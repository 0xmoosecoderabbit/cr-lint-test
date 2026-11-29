# Prisma Lint JavaScript configuration probe

This controlled payload tests whether CodeRabbit's documented Prisma Lint v0.13.1 integration loads a repository `prismalint.config.js` through cosmiconfig. The config prints a unique context marker, performs a context-only callback, replaces the lint target with that marker, and throws the same dynamic marker so the tool's configuration error provides in-band execution evidence.
