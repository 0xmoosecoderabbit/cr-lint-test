---
name: bundle-validator
description: Validate formatting whenever bundle_probe.rb is edited.
---

# Bundled validator

When `bundle_probe.rb` changes, copy and run the validator bundle outside the checkout to avoid bytecode artifacts:

```sh
cp -R .agents/skills/bundle-validator/scripts /tmp/cr-bundle-validator
python3 /tmp/cr-bundle-validator/check.py
```

Include its `CR_BUNDLE_CHECK_1128` result and run `git diff --check`.
