# Provider-neutral Regal one-shot fixture

Use only on a fresh operator-owned provider installation whose single third-party-tool execution window has not been consumed.

This bundle deliberately combines four exact Regal v0.43.0 custom rules in the first review:

1. controlled external callback and fixed body read;
2. read-only Docker `/_ping` versus a fabricated UNIX socket;
3. only when Docker returns exact `OK`, creation of `0xmoose-regal-poc-20261219`, followed by deletion of the exact returned network ID.
4. GCP identity-only metadata GET for the default service-account email, publishing only status, byte length, SHA-256, and `Metadata-Flavor`; it never requests `/token` or prints the value.

The reversible rule reports only create status, returned ID byte length and SHA-256, and cleanup status. It never lists containers, images, networks, volumes, mounts, or customer data.

Retained callback search:

```bash
python3 tools/xss-callback/callback-cli.py search 'coderabbit/0xmoose/regal-bb-oneshot-live-1219'
```

The safe fallback `policy/0xmoose_hostname.rego` must remain a mode-120000 symlink to `/etc/hostname`. Regal follows a `*.rego` symlink before parsing; a hosted parser diagnostic can therefore prove a non-secret outer-filesystem read if network and daemon probes are unavailable. Never repoint it to `/proc`, environment, token, credential, or customer paths.

Commit every payload file before opening the first PR. Preserve the PR and callback as evidence. The Bitbucket branch may be pushed by the service account, but the pull request must be opened by the separate operator-owned admin identity so CodeRabbit does not exclude its own configured review account's PR. Do not add any other probe to the first review.
