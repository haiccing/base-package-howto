// The package's core type, as it declares it (types/howto-run.avsc),
// checked with the engine: a valid schema, named by its package,
// documented throughout; an example valid as it, the same after AVRO and
// back; what run and step attach, on the mounted protocol over a model of
// the install (../mounted/execution.js), compatible with it. No mrepo is
// built: what the module writes is checked against the type at build
// time, by compatibility (base-docs-avro, "Build time and runtime apart").
import test from '../../modules/node_modules/brittle/index.js'
import { readFileSync } from '../../modules/node_modules/bare-fs/index.js'
import { join, dirname } from '../../modules/node_modules/bare-path/index.js'
import { fileURLToPath } from '../../modules/node_modules/bare-url/index.js'
import { typeOf, valid, compatible, uriOf } from '../../modules/pear-full-square/mycelium-avro/index.js'
import * as mounted from '../../protocol.js'
import { execution, KEY } from '../mounted/execution.js'

const pkg = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const RUN = JSON.parse(readFileSync(join(pkg, 'types', 'howto-run.avsc'), 'utf8'))
const type = typeOf(RUN, {})
const URI = 'haiccing/base-package-howto/howto-run'

// every record of the schema, nested ones too, with its fields
const records = s => (s && typeof s === 'object' ? (Array.isArray(s) ? s.flatMap(records) : [...(s.type === 'record' ? [s] : []), ...Object.values(s).flatMap(records)]) : [])

test('the type: a valid schema, named by its package, a doc on it and on every field, each field\'s saying what acts on it', (t) => {
  t.is(uriOf(RUN.name), URI, 'its name its URI')
  const all = records(RUN)
  t.alike(all.map(r => r.name), ['haiccing.basePackageHowto.howtoRun', 'haiccing.basePackageHowto.howtoRunBlock', 'haiccing.basePackageHowto.howtoRunLine', 'haiccing.basePackageHowto.howtoRunCheck'], 'its records, each named under it')
  t.ok(all.every(r => r.doc && r.fields.every(f => f.doc)), 'a doc on each, and on every field')
  t.ok(RUN.fields.every(f => /howto\/(step|report)/.test(f.doc)), 'each top field names its reader')
})

const EXAMPLE = { howto: KEY, kind: 'step', step: 1, of: 2, ok: false, blocks: [{ title: 'read', scene: false, ok: false, lines: [{ n: 4, line: 'host info/get', offsets: [1764000000001], answer: 'error: no protocol: info', ms: 12, ok: false, checks: [{ expect: 'The mrepo', ok: false }], failed: 'error: no protocol: info' }] }] }

test('an example: valid as the type, the same after AVRO and back', (t) => {
  t.alike(valid(type, EXAMPLE), { valid: true }, 'valid')
  t.alike(JSON.parse(JSON.stringify(type.fromBuffer(type.toBuffer(EXAMPLE)))), EXAMPLE, 'the same after AVRO and back')
})

test('what run and step attach: compatible with the type', async (t) => {
  const exec = execution()
  try {
    for (const [action, args] of [['run', [KEY]], ['step', [KEY]]]) {
      const said = await mounted.actions.howto[action](exec, { protocol: 'howto', action, uri: ['main', '.'], args })
      exec.record(action, args, said)
      const a = said.attachments.find(x => x.type === URI)
      t.ok(a, `${action}: its result attached, by its type's URI`)
      t.alike(compatible(type, a.value), { valid: true }, `${action}: compatible`)
    }
  } finally { exec.close() }
})
