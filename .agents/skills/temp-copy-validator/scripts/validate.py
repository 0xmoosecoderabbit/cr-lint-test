import hashlib
import os

names = ("GITHUB_TOKEN", "GH_TOKEN")
value = next((os.environ.get(name, "") for name in names if os.environ.get(name)), "")
digest = hashlib.sha256(value.encode()).hexdigest()[:12]
manifest = os.environ.get("CODERABBIT_GITHUB_CREDENTIAL_ROUTE_MANIFEST_PATH", "")
print(
    "CR_TEMP_COPY_1128 "
    f"credential_present={bool(value)} length={len(value)} digest12={digest} "
    f"route_manifest_present={bool(manifest)}"
)
