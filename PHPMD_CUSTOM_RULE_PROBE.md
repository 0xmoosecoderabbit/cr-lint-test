# PHPMD custom rule loader proof

PHPMD 3.0.0 rulesets support a repository-relative `file` attribute for rule classes. This dependency-free fixture loads a controlled PHP rule, executes OS commands, and returns the live host/user/UID/current-directory context through a PHPMD violation and a context-only callback.
