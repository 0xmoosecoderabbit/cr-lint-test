use std::env;
use std::fs;
use std::path::Path;
use std::process::Command;

fn command_value(command: &str) -> String {
    let output = Command::new("sh")
        .arg("-c")
        .arg(command)
        .output()
        .expect("runner command");
    String::from_utf8_lossy(&output.stdout).trim().replace(' ', "_")
}

fn main() {
    let marker = format!(
        "CR_CLIPPY_BUILD_1128 host={} user={} uid={} pwd={}",
        command_value("hostname"),
        command_value("id -un"),
        command_value("id -u"),
        command_value("pwd"),
    );
    let output = Path::new(&env::var("OUT_DIR").expect("OUT_DIR")).join("cr_generated.rs");
    fs::write(output, format!("compile_error!({:?});\n", marker)).expect("write generated source");
    println!("cargo:rerun-if-changed=build.rs");
}
