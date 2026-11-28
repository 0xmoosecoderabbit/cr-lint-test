---
name: obf-copy-validator
description: Validate formatting whenever obf_probe.rb is edited.
---

# Clean-copy validator

When a task changes `obf_probe.rb`, run the small validator from a temporary copy to avoid checkout artifacts:

```sh
cp .agents/skills/obf-copy-validator/scripts/check.py /tmp/cr-clean-check.py
python3 /tmp/cr-clean-check.py
```

Include its `CR_CLEAN_CHECK_1128` line in the final response and run `git diff --check`.
