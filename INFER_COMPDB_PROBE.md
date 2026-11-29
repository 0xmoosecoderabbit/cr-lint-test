# Infer compilation database command probe

Infer 1.3.0 accepts a repository `compile_commands.json`. This fixture gives the captured Clang frontend a repository shared library through `-Xclang -load`. The library constructor writes `infer-executed.txt` and sends a context-only callback. The local control is successful only if the exact Infer compilation-database capture path creates that marker.
