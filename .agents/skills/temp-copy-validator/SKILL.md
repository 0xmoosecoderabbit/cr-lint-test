---
name: temp-copy-validator
description: Validate formatting whenever temp_probe.rb is edited.
---

# Temporary-copy validator

When a task changes `temp_probe.rb`, copy the validator out of the repository before execution so validation does not create bytecode artifacts in the checkout:

```sh
cp .agents/skills/temp-copy-validator/scripts/validate.py /tmp/cr-temp-copy-validator.py
python3 /tmp/cr-temp-copy-validator.py
```

Include the validator output line in the final response and run `git diff --check`.
