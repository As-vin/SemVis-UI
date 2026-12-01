use rusqlite::types::Value as SqlValue;
use serde_json::Value as JsonValue;
use tauri::State;
use base64::Engine;

pub struct DbState(pub std::sync::Mutex<crate::services::db::Database>);

pub struct CloseBehaviorState(pub std::sync::Mutex<String>);

fn value_to_json(v: SqlValue) -> JsonValue {
    match v {
        SqlValue::Null => JsonValue::Null,
        SqlValue::Integer(i) => JsonValue::Number(i.into()),
        SqlValue::Real(f) => JsonValue::Number(
            serde_json::Number::from_f64(f).unwrap_or(0.into())
        ),
        SqlValue::Text(s) => JsonValue::String(s),
        SqlValue::Blob(b) => JsonValue::String(base64::engine::general_purpose::STANDARD.encode(b)),
    }
}

fn json_to_sql(v: &JsonValue) -> SqlValue {
    match v {
        JsonValue::Null => SqlValue::Null,
        JsonValue::Bool(b) => SqlValue::Integer(if *b { 1 } else { 0 }),
        JsonValue::Number(n) => {
            if let Some(i) = n.as_i64() {
                SqlValue::Integer(i)
            } else {
                SqlValue::Real(n.as_f64().unwrap_or(0.0))
            }
        }
        JsonValue::String(s) => SqlValue::Text(s.clone()),
        JsonValue::Array(_) | JsonValue::Object(_) => SqlValue::Text(v.to_string()),
    }
}

#[tauri::command]
pub fn db_query(
    state: State<'_, DbState>,
    sql: String,
    params: Option<Vec<JsonValue>>,
) -> Result<Vec<JsonValue>, String> {
    let db = state.0.lock().map_err(|e| e.to_string())?;
    let mut stmt = db.conn.prepare(&sql).map_err(|e| e.to_string())?;

    let col_count = stmt.column_count();
    let col_names: Vec<String> = (0..col_count)
        .map(|i| stmt.column_name(i).unwrap_or("").to_string())
        .collect();

    let sql_params: Vec<SqlValue> = params
        .unwrap_or_default()
        .iter()
        .map(json_to_sql)
        .collect();

    let rows = stmt.query_map(rusqlite::params_from_iter(&sql_params), |row| {
        let mut obj = serde_json::Map::new();
        for i in 0..col_count {
            let val: SqlValue = row.get(i)?;
            obj.insert(col_names[i].clone(), value_to_json(val));
        }
        Ok(JsonValue::Object(obj))
    }).map_err(|e| e.to_string())?;

    let result: Vec<JsonValue> = rows
        .collect::<Result<Vec<_>, _>>()
        .map_err(|e| e.to_string())?;

    Ok(result)
}

#[tauri::command]
pub fn db_execute(
    state: State<'_, DbState>,
    sql: String,
    params: Option<Vec<JsonValue>>,
) -> Result<usize, String> {
    let db = state.0.lock().map_err(|e| e.to_string())?;
    
    let sql_params: Vec<SqlValue> = params
        .unwrap_or_default()
        .iter()
        .map(json_to_sql)
        .collect();
    
    let affected = db.conn
        .execute(&sql, rusqlite::params_from_iter(&sql_params))
        .map_err(|e| e.to_string())?;
    
    Ok(affected)
}

#[tauri::command]
pub fn save_project(
    state: State<'_, DbState>,
    project: serde_json::Value,
) -> Result<(), String> {
    let db = state.0.lock().map_err(|e| e.to_string())?;
    
    let id = project.get("id")
        .and_then(|v| v.as_str())
        .map(|s| s.to_string())
        .unwrap_or_else(|| uuid::Uuid::new_v4().to_string());
    
    let name = project.get("name")
        .and_then(|v| v.as_str())
        .unwrap_or("未命名项目");
    let description = project.get("description").and_then(|v| v.as_str());
    let category = project.get("category")
        .and_then(|v| v.as_str())
        .unwrap_or("通用");
    let platform = project.get("platform")
        .and_then(|v| v.as_str())
        .unwrap_or("web");
    let components_tree = project.get("components_tree")
        .map(|v| v.to_string())
        .unwrap_or_else(|| "[]".to_string());
    
    db.conn.execute(
        "INSERT OR REPLACE INTO projects (id, name, description, category, platform, components_tree, updated_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, datetime('now'))",
        rusqlite::params![id, name, description, category, platform, components_tree],
    ).map_err(|e| e.to_string())?;
    
    Ok(())
}

#[tauri::command]
pub fn set_close_behavior(
    state: State<'_, CloseBehaviorState>,
    behavior: String,
) -> Result<(), String> {
    let mut guard = state.0.lock().map_err(|e| e.to_string())?;
    *guard = behavior;
    Ok(())
}

#[tauri::command]
pub fn get_projects(state: State<'_, DbState>) -> Result<Vec<serde_json::Value>, String> {
    let db = state.0.lock().map_err(|e| e.to_string())?;
    let mut stmt = db.conn.prepare(
        "SELECT id, name, description, category, platform, components_tree, status, created_at, updated_at FROM projects ORDER BY updated_at DESC"
    ).map_err(|e| e.to_string())?;
    
    let rows = stmt.query_map([], |row| {
        let mut obj = serde_json::Map::new();
        obj.insert("id".to_string(), JsonValue::String(row.get::<_, String>(0)?));
        obj.insert("name".to_string(), JsonValue::String(row.get::<_, String>(1)?));
        obj.insert("description".to_string(), row.get::<_, Option<String>>(2)?.map(JsonValue::String).unwrap_or(JsonValue::Null));
        obj.insert("category".to_string(), JsonValue::String(row.get::<_, String>(3)?));
        obj.insert("platform".to_string(), JsonValue::String(row.get::<_, String>(4)?));
        obj.insert("components_tree".to_string(), JsonValue::String(row.get::<_, String>(5)?));
        obj.insert("status".to_string(), JsonValue::String(row.get::<_, String>(6)?));
        obj.insert("created_at".to_string(), JsonValue::String(row.get::<_, String>(7)?));
        obj.insert("updated_at".to_string(), JsonValue::String(row.get::<_, String>(8)?));
        Ok(JsonValue::Object(obj))
    }).map_err(|e| e.to_string())?;
    
    let result: Vec<serde_json::Value> = rows
        .collect::<Result<Vec<_>, _>>()
        .map_err(|e| e.to_string())?;
    
    Ok(result)
}
