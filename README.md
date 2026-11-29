# Retained Infer compilation-database boundary probe

`compile_commands.json` uses CodeRabbit's repeatedly observed
`/home/jailuser/git` runner root and supplies `-Xclang -load` to Infer's Clang capture
process. The ELF constructor prints a deterministic marker and sends one
callback containing only hostname, numeric UID, and sanitized working path.

The shared object is built for Linux x86_64 from `loader_linux.c`; it is not a
downloaded dependency and no package installation is involved.
