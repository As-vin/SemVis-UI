use rusqlite::{Connection, Result};
use tauri::AppHandle;
use tauri::Manager;
use std::path::PathBuf;

pub struct Database {
    pub conn: Connection,
}

impl Database {
    /// 新建/打开本地 SQLite 数据库连接
    pub fn new(app_handle: &AppHandle) -> Result<Self> {
        let db_path = Self::db_path(app_handle);
        
        if let Some(parent) = db_path.parent() {
            std::fs::create_dir_all(parent)
                .map_err(|e| rusqlite::Error::SqliteFailure(
                    rusqlite::ffi::Error::new(1),
                    Some(e.to_string())
                ))?;
        }
        
        let conn = Connection::open(&db_path)?;
        conn.execute("PRAGMA foreign_keys = ON", [])?;
        let _ : String = conn.query_row("PRAGMA journal_mode = WAL", [], |row| row.get(0))?;
        
        Ok(Self { conn })
    }
    
    fn db_path(app_handle: &AppHandle) -> PathBuf {
        app_handle
            .path()
            .app_data_dir()
            .expect("Failed to get app data dir")
            .join("semvis.db")
    }
    
    pub fn init_tables(&self) -> Result<()> {
        // 1. users
        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                username TEXT NOT NULL,
                avatar TEXT,
                balance INTEGER DEFAULT 0,
                streak_days INTEGER DEFAULT 0,
                last_checkin DATE,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )", []
        )?;
        
        // 2. projects
        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS projects (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                description TEXT,
                category TEXT NOT NULL,
                platform TEXT NOT NULL,
                theme_id TEXT,
                components_tree TEXT NOT NULL,
                status TEXT DEFAULT 'draft',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )", []
        )?;
        
        // 3. menus
        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS menus (
                id TEXT PRIMARY KEY,
                project_id TEXT NOT NULL REFERENCES projects(id),
                parent_id TEXT REFERENCES menus(id),
                name TEXT NOT NULL,
                icon TEXT,
                path TEXT,
                sort_order INTEGER DEFAULT 0,
                level INTEGER DEFAULT 0,
                is_visible INTEGER DEFAULT 1,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )", []
        )?;
        
        // 4. pages
        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS pages (
                id TEXT PRIMARY KEY,
                menu_id TEXT NOT NULL REFERENCES menus(id),
                project_id TEXT NOT NULL REFERENCES projects(id),
                name TEXT NOT NULL,
                layout_type TEXT DEFAULT 'default',
                elements_tree TEXT NOT NULL,
                preview_image TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )", []
        )?;
        
        // 5. page_elements
        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS page_elements (
                id TEXT PRIMARY KEY,
                page_id TEXT NOT NULL REFERENCES pages(id),
                project_id TEXT NOT NULL REFERENCES projects(id),
                component_id TEXT NOT NULL,
                component_type TEXT NOT NULL,
                element_name TEXT,
                element_path TEXT NOT NULL,
                parent_element_id TEXT REFERENCES page_elements(id),
                styles TEXT DEFAULT '{}',
                props TEXT DEFAULT '{}',
                is_reusable INTEGER DEFAULT 1,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )", []
        )?;
        
        // 6. component_registry
        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS component_registry (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                name_en TEXT,
                category TEXT NOT NULL,
                type TEXT NOT NULL,
                aliases TEXT,
                description TEXT,
                default_styles TEXT NOT NULL,
                default_props TEXT NOT NULL,
                render_code TEXT,
                is_official INTEGER DEFAULT 1,
                version TEXT DEFAULT '1.0.0',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )", []
        )?;
        
        // 7. replacement_history
        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS replacement_history (
                id TEXT PRIMARY KEY,
                project_id TEXT NOT NULL REFERENCES projects(id),
                user_input TEXT NOT NULL,
                parsed_term_id TEXT,
                parsed_component_type TEXT,
                target_element_ids TEXT NOT NULL,
                before_styles TEXT NOT NULL,
                after_styles TEXT NOT NULL,
                is_undone INTEGER DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )", []
        )?;
        
        // 8. semantic_mappings
        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS semantic_mappings (
                id TEXT PRIMARY KEY,
                input_pattern TEXT NOT NULL,
                match_type TEXT NOT NULL,
                target_id TEXT NOT NULL,
                target_name TEXT NOT NULL,
                weight INTEGER DEFAULT 100,
                usage_count INTEGER DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )", []
        )?;
        
        // 9. private_templates
        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS private_templates (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                category TEXT NOT NULL,
                components TEXT NOT NULL,
                theme TEXT NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )", []
        )?;
        
        // 10. cached_terms
        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS cached_terms (
                id TEXT PRIMARY KEY,
                name_cn TEXT NOT NULL,
                name_en TEXT NOT NULL,
                category TEXT NOT NULL,
                data TEXT NOT NULL,
                synced_at DATETIME
            )", []
        )?;
        
        // 11. download_records
        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS download_records (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                template_id TEXT NOT NULL,
                cost INTEGER NOT NULL,
                downloaded_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )", []
        )?;
        
        // 12. app_config
        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS app_config (
                key TEXT PRIMARY KEY,
                value TEXT NOT NULL
            )", []
        )?;
        
        self.create_indexes()?;
        Ok(())
    }
    
    fn create_indexes(&self) -> Result<()> {
        let indexes = [
            "CREATE INDEX IF NOT EXISTS idx_menus_project_id ON menus(project_id)",
            "CREATE INDEX IF NOT EXISTS idx_menus_parent_id ON menus(parent_id)",
            "CREATE INDEX IF NOT EXISTS idx_pages_menu_id ON pages(menu_id)",
            "CREATE INDEX IF NOT EXISTS idx_pages_project_id ON pages(project_id)",
            "CREATE INDEX IF NOT EXISTS idx_page_elements_page_id ON page_elements(page_id)",
            "CREATE INDEX IF NOT EXISTS idx_page_elements_component_type ON page_elements(component_type)",
            "CREATE INDEX IF NOT EXISTS idx_page_elements_project_id ON page_elements(project_id)",
            "CREATE INDEX IF NOT EXISTS idx_component_registry_type ON component_registry(type)",
            "CREATE INDEX IF NOT EXISTS idx_component_registry_category ON component_registry(category)",
            "CREATE INDEX IF NOT EXISTS idx_replacement_history_project_id ON replacement_history(project_id)",
            "CREATE INDEX IF NOT EXISTS idx_semantic_mappings_pattern ON semantic_mappings(input_pattern)",
        ];
        
        for sql in indexes {
            self.conn.execute(sql, [])?;
        }
        Ok(())
    }
}
