# PHPMD PHP configuration loader proof

PHPMD 3.0.0 auto-discovers `phpmd.php` and loads it with PHP `include`. This controlled payload emits a unique runtime marker, rewrites the analyzed probe with the same marker, and makes a context-only callback. It does not access secrets, metadata services, or other tenants.
