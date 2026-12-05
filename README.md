# base-package-howto

The howto protocol: a how-to's steps run in a scene of its own, each line a request, what each answers checked.

A how-to is a page and its script, `steps.haicc`, beside it: its steps,
each line as typed after `haicc`, with what it answers (`# expect:`).
Deployed, this package is the runner's mrepo: the boot mrepo's
protocols, a service, crud and the runner. A run deploys the scene, a
child from this same package below it, `<runner>-scene`; a line runs
there, `.` the scene, sent through the runner's own inbox: it sees what
is below the scene, nothing above.

## Links

- [run](modules/pear-full-square/mrepo-base-howto/external/run/)
- [step](modules/pear-full-square/mrepo-base-howto/external/step/)
- [report](modules/pear-full-square/mrepo-base-howto/external/report/)
- [reset](modules/pear-full-square/mrepo-base-howto/external/reset/)
- [howto](howto/)
- [mrepo](mrepo/)
- [types](types/)
- [test](test/)
- [test-reports](test-reports/)
- [modules](modules/)

## Decided

- **Brought over in stages** (the human, 2026-12-02: "Go ahead"): the
  runner first, with every how-to a scene child can hold (ten), its
  answers today's; then each how-to an install of its own, run by its
  package's pre-release, with those that need the install's own boot
  mrepo. A how-to on a parked package comes back with it.
- **The scene, a child of its own** (the same): deployed below the
  runner's mrepo, a line's `.` that child; fresh for a run and for a
  first step; a reset tears down what it linked from the inside out,
  then the scene, its records with it.
- **An expect reads what the terminal prints** (the same): the message
  and each attachment's line, or `error: <message>`; one function, in
  `mrepo-base-request`, for the `haicc` command and the runner.
- **A script found in the sources** (the same; no `documents`, its list
  documented alone (the human, 2026-12-03: "Go ahead", on the opening review)): a package's bundle found where the install's
  sources offer it; every page with its steps is the docs mrepo's.
- **The scene named after its runner**, `<runner>-scene` (the human,
  2026-12-03: "Go ahead", on the opening review); torn down deepest
  first by what `haicc/mrepos` lists at the runner, below the scene
  (the human, 2026-12-03: "Go ahead", on the re-review).
- **A run's result, the type `howto-run`** (the human, 2026-12-03: "Go ahead", on the re-review): attached to `run`'s and
  `step`'s answers, read back by `step` and `report`; each field what
  acts on it.

## Included packages

- [base-package-runtime](../base-package-runtime/)
- [base-package-info](../base-package-info/)
- [base-package-help](../base-package-help/)
- [base-package-haici](../base-package-haici/)
- [base-package-protocol](../base-package-protocol/)
- [base-package-boot](../base-package-boot/)
- [base-package-service](../base-package-service/)
- [base-package-haicc](../base-package-haicc/)
- [base-package-crud](../base-package-crud/)

## Config

The `howto` protocol's, in `protocol.js`; no state. Every action at the
runner's mrepo itself, `.`; a how-to by its key, `<org>/<package>/<name>`
(`haiccing/base-package-runtime/own-install`), its package in the
install's sources.

| action | arguments | what it does |
|---|---|---|
| `run`, the default | the how-to | through: the scene thrown away and deployed fresh, every step, every check; its result attached |
| `step` | the how-to | the next step, its answers; the first deploys the scene fresh; its result attached |
| `report` | the how-to, `json` or `md` | its last run, from the request log |
| `reset` | the how-to, optional | the scene thrown away, deepest first; stepping from the first step again |

## Types

[types/](types/): `howto-run`, a run's or a step's result, attached to
their answers and read back by `step` and `report`.

## Package

- `protocol.js`: the `howto` protocol, its config and its actions, from
  `mrepo-base-howto`.
- `mrepo/`: the runner's mrepo, and each scene's: the list, its service,
  its hooks, its runtime config.
- `types/`: `howto-run`.
- `main.js`: the dispatcher, the bundle's main, generated.
