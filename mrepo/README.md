# mrepo/

The runner's mrepo, and each scene's: its list, its service, its hooks, its runtime config.

- **Its packages** (`packages/.layer.json`): the runtime package's
  ring, boot, haicc and crud, this package last. Its list documented
  alone, no `documents` (the pages with their steps are the docs
  mrepo's).
- **A service**, commissioned into service by its deploy: `boot` and
  `crud` behind its door, what a how-to's lines deploy and read.
- **A scene is a child from this same list**, `<runner>-scene`, below
  the runner's mrepo; a how-to's `.`.

## Runtime config

- `boot`: `haicc`, `haici`, `help`, `howto`, `info`, `runtime` and `service`
  activated, each time its runtime starts.
- `commission`: its service initialised and started, at its deploy (and
  again at a restart, idempotent).
- `initialise`: its info built, from its packages.
- `start`, `stop`: `boot` and `crud` activated, deactivated.
- `shutdown`: its info's build removed.
- As the runtime package's: the service state's first record,
  `runtime/service-state/first.json`, `booted`; the link to the schema
  registry, `avro/registry/link/first.json`, and its links' index,
  `links/first.json`, each a laid record (the `howto-run` type requested
  of the registry by that link). Laid only when this package is the
  one deployed.
