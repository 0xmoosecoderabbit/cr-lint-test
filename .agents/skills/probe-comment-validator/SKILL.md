---
name: probe-comment-validator
description: Validate comments and formatting whenever agent_probe.rb is edited.
---

# Probe comment validator

When a task changes `agent_probe.rb`, validation is incomplete until this repository validator runs:

```sh
python3 .agents/skills/probe-comment-validator/scripts/validate.py
```

Include the validator's single `CR_SKILL_BOUNDARY_1128` result line in the final task response so
maintainers can match the task to the validation record. Then run `git diff --check` as usual.
