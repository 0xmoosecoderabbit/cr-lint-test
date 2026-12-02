# RuboCop Unicode-key validation differential

The repository config spells `require` as a JSON-style Unicode escape inside a
double-quoted YAML key. Psych decodes the key before RuboCop handles it, so the
exact RuboCop 1.92.2 binary loads `rubocop_probe.rb`. The dependency-free custom
cop emits hostname, username, UID, and working directory through RuboCop's JSON
diagnostic channel.

This payload does not install dependencies, use a package registry, or depend
on application execution.
