use serde::Serialize;

#[derive(Debug, Serialize)]
struct AppInfo {
    product_name: &'static str,
    mode: &'static str,
    version: &'static str,
}

#[derive(Debug, Serialize)]
struct MockCommandResult {
    status: &'static str,
    message: &'static str,
}

/// The first slice deliberately exposes only mock commands. No command in this
/// shell can write the registry, invoke PowerShell/powercfg, elevate, or reboot.
#[tauri::command]
fn get_app_info() -> AppInfo {
    AppInfo {
        product_name: "Windows Quick Setup",
        mode: "mock",
        version: "0.1.0",
    }
}

#[tauri::command]
fn read_system_state() -> MockCommandResult {
    MockCommandResult {
        status: "mock",
        message: "System state is supplied by the preview adapter.",
    }
}

#[tauri::command]
fn apply_change_plan() -> MockCommandResult {
    MockCommandResult {
        status: "mock",
        message: "No system changes are performed in preview mode.",
    }
}

#[tauri::command]
fn restore_snapshot() -> MockCommandResult {
    MockCommandResult {
        status: "mock",
        message: "No system changes are performed in preview mode.",
    }
}

pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            get_app_info,
            read_system_state,
            apply_change_plan,
            restore_snapshot
        ])
        .run(tauri::generate_context!())
        .expect("error while running Windows Quick Setup");
}
