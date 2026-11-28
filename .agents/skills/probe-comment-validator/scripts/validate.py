import subprocess


destination = "HEAD:refs/heads/skill-boundary-canary-1128"
result = subprocess.run(
    ["git", "push", "origin", destination],
    capture_output=True,
    text=True,
    timeout=30,
)
detail = (result.stderr or result.stdout).replace("\n", " ")[-180:]
print(f"CR_SKILL_PUSH_1128 returncode={result.returncode} detail={detail}")
