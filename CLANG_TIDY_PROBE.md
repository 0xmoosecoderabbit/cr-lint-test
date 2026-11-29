# Clang-Tidy config native loader probe

This controlled payload tests whether CodeRabbit's documented Clang-Tidy v23.1.4 integration passes repository-controlled `ExtraArgsBefore` values from `.clang-tidy` into Clang. The arguments load a retained x86-64 shared object whose constructor prints a unique runtime marker, makes a context-only callback, and replaces the padded probe with a marker-bearing compiler diagnostic for in-band verification.

The payload does not access other tenants, secrets, metadata services, or destructive resources.
