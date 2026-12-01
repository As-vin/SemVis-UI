#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod commands;
mod services;

use commands::{DbState, CloseBehaviorState};
use tauri::Manager;

fn main() {
    let app = tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .setup(|app| {
            let db = services::db::Database::new(app.handle())?;
            db.init_tables()?;
            app.manage(DbState(std::sync::Mutex::new(db)));
            app.manage(CloseBehaviorState(std::sync::Mutex::new(
                "minimize".to_string(),
            )));

            // Setup system tray
            if let Some(window_icon) = app.default_window_icon() {
                let show_i = tauri::menu::MenuItem::with_id(
                    app,
                    "show",
                    "显示",
                    true,
                    None::<&str>,
                )?;
                let separator = tauri::menu::PredefinedMenuItem::separator(app)?;
                let quit_i = tauri::menu::MenuItem::with_id(
                    app,
                    "quit",
                    "退出",
                    true,
                    None::<&str>,
                )?;
                let menu = tauri::menu::Menu::with_items(app, &[&show_i, &separator, &quit_i])?;

                tauri::tray::TrayIconBuilder::new()
                    .icon(window_icon.clone())
                    .menu(&menu)
                    .show_menu_on_left_click(false)
                    .on_menu_event(|app, event| {
                        match event.id.as_ref() {
                            "show" => {
                                if let Some(window) = app.get_webview_window("main") {
                                    let _ = window.show();
                                    let _ = window.set_focus();
                                }
                            }
                            "quit" => {
                                app.exit(0);
                            }
                            _ => {}
                        }
                    })
                    .on_tray_icon_event(|tray, event| {
                        if let tauri::tray::TrayIconEvent::Click {
                            button,
                            button_state,
                            ..
                        } = event
                        {
                            if button == tauri::tray::MouseButton::Left
                                && button_state == tauri::tray::MouseButtonState::Up
                            {
                                if let Some(window) = tray.app_handle().get_webview_window("main")
                                {
                                    let _ = window.show();
                                    let _ = window.set_focus();
                                }
                            }
                        }
                    })
                    .build(app)?;
            }

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::db_query,
            commands::db_execute,
            commands::save_project,
            commands::get_projects,
            commands::set_close_behavior,
        ])
        .build(tauri::generate_context!())
        .expect("error while building tauri application");

    app.run(|app_handle, event| {
        match event {
            tauri::RunEvent::WindowEvent {
                label, event, ..
            } => {
                if label == "main" {
                    if let tauri::WindowEvent::CloseRequested { api, .. } = event {
                        let state = app_handle.state::<CloseBehaviorState>();
                        let behavior = state.0.lock().unwrap_or_else(|e| e.into_inner());
                        if behavior.as_str() == "close" {
                            // Allow default close (exit app)
                            return;
                        }
                        // Default: minimize to tray
                        api.prevent_close();
                        if let Some(window) = app_handle.get_webview_window("main") {
                            let _ = window.hide();
                        }
                    }
                }
            }
            _ => {}
        }
    });
}
