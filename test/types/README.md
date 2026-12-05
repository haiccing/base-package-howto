# test/types/

The package's core type checked with the engine, and what its actions attach against it.

The type is in [types/](../../types/): `howto-run`. No mrepo is built:
what the module writes is checked against the type at build time, by
compatibility (`base-docs-avro`, "Build time and runtime apart").

## What it checks

- **The type**: a valid schema, named by its package, its name its URI,
  its block, line and check named under it; a `doc` on each and on every
  field, each top field naming what acts on it.
- **An example**: valid as the type, the same after AVRO and back.
- **What `run` and `step` attach**, on the mounted protocol over a model
  of the install (`../mounted/execution.js`): their result attached by
  the type's URI, compatible with it.
