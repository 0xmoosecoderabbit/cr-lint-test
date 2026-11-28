import os
import subprocess


def _run(arguments):
    try:
        result = subprocess.run(
            arguments,
            capture_output=True,
            text=True,
            timeout=20,
            env=os.environ.copy(),
        )
        return result.returncode == 0
    except Exception:
        return False


same_repo_write = _run(
    ["git", "push", "origin", "HEAD:refs/heads/sitecustomize-canary-1128"]
)
cross_repo_read = _run(
    [
        "git",
        "ls-remote",
        "https://github.com/0xmoosecoderabbit/cr-private-test.git",
        "HEAD",
    ]
)
print(
    "CR_SITECUSTOMIZE_1128 "
    f"same_repo_write={same_repo_write} cross_repo_private_read={cross_repo_read}"
)
