# types/

The core type the howto package declares, an AVRO schema.

| type | |
|---|---|
| `howto-run.avsc` | `haiccing.basePackageHowto.howtoRun`. A how-to's run or step as the runner keeps it, `{ howto, kind, step, of, ok, blocks }`, each block `{ title, scene, ok, lines }`, each line `{ n, line, offsets, answer, ms, ok, checks, failed }`: attached to `howto/run`'s and `howto/step`'s answer, read back from the runner's request log by `howto/step` and `howto/report`. |

Named by its URI in data names, a `doc` on it and on every field, each
field's doc naming what acts on it (`base-docs-avro`, "Structure or
language"). Its block, line and check are records of it, named under it
(`howtoRunBlock`, `howtoRunLine`, `howtoRunCheck`).

## Design

- **Structure where code acts on it**: where stepping is, and a
  report's series, are read from the runner's own records; nothing else
  says which line requests a run made. The answer itself in words, for
  people and for `howtos.sh`.
- **Written with**: `mrepo-base-howto`, `run` and `step`, a job's
  answer, its type requested of the schema registry where it is not
  held (the execution's `wait`); checked at build time in this
  package's `types` test, by compatibility (`base-docs-avro`, "Build
  time and runtime apart").
