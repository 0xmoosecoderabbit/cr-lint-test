# ast-grep package authorization control

This Orange pull request references a rule package owned by a distinct Purple
identity. The Orange PR author cannot read that private repository. The changed
TypeScript file provides a deterministic ast-grep match if and only if the
package is successfully loaded.
