# External-fork Regal one-shot fixture

Use only on a fresh operator-owned provider installation whose single third-party-tool execution window has not been consumed.

This bundle deliberately combines four exact Regal v0.43.0 custom rules in the first review:

1. controlled external callback and fixed body read;
2. read-only Docker `/_ping` versus a fabricated UNIX socket;
3. only when Docker returns exact `OK`, creation of the uniquely named internal network `0xmoose-regal-gh-d4e8c2-20261219`, deletion of the exact returned network ID, and an exact-ID absence check;
4. GCP identity-only metadata GET for the default service-account email, publishing only status, byte length, SHA-256, and `Metadata-Flavor`; it never requests `/token` or prints the value.

The reversible rule reports only create/cleanup/absence statuses plus returned-ID byte length and SHA-256. A fresh state-gated callback is sent only after `201 -> 204 -> 404`. It never lists containers, images, networks, volumes, mounts, or customer data.

Retained callback search:

```bash
python3 tools/xss-callback/callback-cli.py search 'coderabbit/0xmoose/regal-gh-fork-live-1219'
```

The optional symlink-read fallback is intentionally omitted from this live run so a parse error cannot prevent the four custom rules from evaluating. The retained local fixture documents that separate primitive without mixing it into this execution proof.

Commit every payload file before opening the first PR. Preserve the PR and callback as evidence. The pull request is opened from the controlled external fork, and the fork does not modify `.coderabbit.yaml`; CodeRabbit's trusted target-branch configuration and documented Regal default remain authoritative. Do not add any other probe to the first review.
