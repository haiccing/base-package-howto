// The package's protocol as it is mounted: its protocol.js, what a runtime
// loads through the dispatcher's /protocol entry (imported here directly:
// this test is itself run by the dispatcher), its config value by value,
// and each action run on a minimal execution (execution.js: a model of the
// install, the sources a folder, the request log stood in). No mrepo is
// built. Every action the config names must be run here: the last test
// fails when one was left out.
import test from '../../modules/node_modules/brittle/index.js'
import * as mounted from '../../protocol.js'
import { execution, KEY } from './execution.js'

const RUN = 'haiccing/base-package-howto/howto-run'
const ran = new Set()
// an action that wrote into the execution's log as it ran: every one must
const logged = new Set()
const act = async (name, exec, args) => {
  ran.add(name)
  const before = exec.entries?.length ?? 0
  try {
    const out = await mounted.actions.howto[name](exec, { protocol: 'howto', action: name, uri: ['main', '.'], args })
    const said = typeof out === 'string' ? { message: out, attachments: [] } : out
    exec.record(name, args, said)
    return said
  } finally { if ((exec.entries?.length ?? 0) > before) logged.add(name) }
}
const resultOf = said => said.attachments.find(a => a.type === RUN)?.value

test('loaded as a runtime loads it: one protocol, howto, its config and its actions', (t) => {
  t.alike(Object.keys(mounted.protocols), ['howto'], 'the package provides the howto protocol, and no other')
  t.alike(Object.keys(mounted.actions), ['howto'])
  t.alike(Object.keys(mounted.actions.howto).sort(), Object.keys(mounted.protocols.howto.actions).sort(), 'a function for every action configured, and no other')
})

test('its config, value by value', (t) => {
  const cfg = mounted.protocols.howto
  t.is(cfg.package, 'haiccing/base-package-howto', 'the package that brings it')
  t.ok(cfg.description, 'its description')
  t.alike(Object.keys(cfg).sort(), ['actions', 'default', 'description', 'package'], 'nothing else: not behind a state')
  t.is(cfg.default, 'run', 'its default action: howto alone is howto/run')
  t.alike(Object.keys(cfg.actions), ['run', 'step', 'report', 'reset'])
  for (const a of Object.keys(cfg.actions)) {
    t.alike(cfg.actions[a].uris, ['.'], `${a}: at the runner's mrepo itself`)
    t.ok(cfg.actions[a].description, `${a}: its description`)
    t.absent('states' in cfg.actions[a] || 'target' in cfg.actions[a], `${a}: no states, no target`)
  }
  t.alike(cfg.actions.run.args, ['howto'], 'run: the how-to, by its key')
  t.alike(cfg.actions.step.args, ['howto'], 'step: the how-to')
  t.alike(cfg.actions.report.args, ['howto', 'format?'], 'report: the how-to, its format optional')
  t.alike(cfg.actions.reset.args, ['howto?'], 'reset: the how-to optional, the scene is one')
})

test('run, step, report, reset: each on a minimal execution, nothing written by the action itself', async (t) => {
  const exec = execution()
  try {
    const r = await act('run', exec, [KEY])
    t.is(r.message, `${KEY}: passed, 2 steps.`, 'run: through, passed, in words')
    t.alike([resultOf(r).kind, resultOf(r).of, resultOf(r).ok], ['run', 2, true], 'its result attached, howto-run')
    t.alike([...exec.deployed.keys()], ['howtos-scene', 'howtos-scene/host', 'howtos-scene/host/peer-1'], 'its scene a child below the runner, <runner>-scene; what its lines deployed below it')
    const s = await act('step', exec, [KEY])
    t.alike([resultOf(s).step, resultOf(s).ok], [1, true], 'step: after a run, the first again, the scene fresh')
    const p = await act('report', exec, [KEY, 'md'])
    t.ok(p.message.startsWith(`# ${KEY}`), 'report: the steps done since, as a page')
    const x = await act('reset', exec, [])
    t.ok(x.message.startsWith('The scene thrown away: howtos-scene/host, howtos-scene torn down'), 'reset: the scene the step left thrown away, deepest first')
    t.alike([...exec.deployed.keys()], [], 'nothing of it left')
    await t.exception(mounted.actions.howto.run(exec, { args: ['nope'] }), /not a how-to: nope/, 'a key that is none: refused')
  } finally { exec.close() }
})

test('nothing forgotten: every action configured run here, each writing into the request\'s log', (t) => {
  t.alike([...ran].sort(), Object.keys(mounted.protocols.howto.actions).sort(), 'every action run')
  t.alike([...logged].sort(), Object.keys(mounted.protocols.howto.actions).sort(), 'each one logged as it ran')
})
