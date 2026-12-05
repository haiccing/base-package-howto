// An execution as the howto actions see it, no mrepo built: the runtime's
// way into its own inbox (submit, completedBy) answering from a model of
// the install (what is deployed where below the runner), the sources a
// folder holding a package with a how-to's script, the packages manifest
// and the request log read through exec.xpath, stood in; waiting runs the
// job at once. Shared by the mounted and the types tests.
import Bundle from '../../modules/node_modules/bare-bundle/index.js'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from '../../modules/node_modules/bare-fs/index.js'
import { join } from '../../modules/node_modules/bare-path/index.js'
import { tmpdir } from '../../modules/node_modules/bare-os/index.js'
import { words } from '../../modules/pear-full-square/mrepo-base-request/index.js'

export const KEY = 'haiccing/base-package-demo/demo'
export const SCRIPT = '# scene: a host\n. boot/deploy host haiccing/base-package-runtime\n# step: read\nhost info/get\n# expect: info/get at\n# step: deeper\nhost boot/deploy peer-1 haiccing/base-package-runtime\n# expect: Deployed peer-1\n'

export function execution () {
  const work = mkdtempSync(join(tmpdir(), 'howto-mounted-'))
  const sources = join(work, 'sources')
  mkdirSync(join(sources, 'haiccing'), { recursive: true })
  const b = new Bundle()
  b.write('/howto/demo/steps.haicc', SCRIPT)
  writeFileSync(join(sources, 'haiccing', 'base-package-demo.bundle'), b.toBuffer())
  writeFileSync(join(sources, 'haiccing', 'manifest.json'), JSON.stringify({ packages: { 'haiccing/base-package-demo': { file: 'haiccing/base-package-demo.bundle' } } }))
  const deployed = new Map()
  const done = []
  const answered = new Map()
  let clock = 1764000000000
  const said = (status, message) => ({ returned: { status, message, attachments: [] } })
  const answerFor = w => {
    if (w[0] === 'haicc') {
      const [, at, ...rest] = w
      if (!deployed.has(at)) return said('failed', `not reachable: ${at}`)
      if (rest[0] === 'boot/deploy') { deployed.set(`${at}/${rest[1]}`, true); return said('done', `Deployed ${rest[1]} as local/${rest[1]}.`) }
      if (rest[0] === 'boot/teardown') { deployed.delete(`${at}/${rest[1]}`); return said('done', `Torn down ${rest[1]}.`) }
      return said('done', `${rest.join(' ')} at ${at}.`)
    }
    if (w[0] === 'boot/deploy') { deployed.set(w[1], true); return said('done', `Deployed ${w[1]} as local/${w[1]}.`) }
    if (w[0] === 'boot/teardown') { deployed.delete(w[1]); return said('done', `Torn down ${w[1]}.`) }
    if (w[0] === 'haicc/mrepos') return said('done', [...deployed.keys()].map(p => `local/${p.split('/').pop()} at ${p}, from haiccing/x, running.`).join('\n'))
    return said('failed', `no such command here: ${w.join(' ')}`)
  }
  const keep = (offset, request) => done.push({ offset, value: request })
  const submit = async request => {
    const offset = clock++
    const back = { ...request, ...answerFor(words(request.command)) }
    keep(offset, back)
    answered.set(offset, back)
    return offset
  }
  return {
    work,
    deployed,
    // a request of the runner's own, recorded as the runtime records it
    record: (action, args, returned) => keep(clock++, { command: `howto/${action}`, form: { protocol: 'howto', action, uri: ['main', '.'], args }, parent: null, returned: { status: 'done', ...returned } }),
    runtime: { dir: work, uri: 'local/howtos', submit, completedBy: async o => answered.get(o) ?? null, types: null },
    wait: job => job(),
    put: () => { throw new Error('written') },
    remove: () => { throw new Error('written') },
    xpath: async uri => {
      const records = uri === 'packages/manifest/*' ? [{ offset: 1, value: { packages: [{ name: 'haiccing/base-package-howto' }], sources: [`folder:${sources}`] } }] : uri === 'request/done/*' ? [...done].reverse() : []
      const refs = records.map(r => ({ at: `${uri}[${r.offset}]`, content: async () => r }))
      return { metadata: () => ({ logical: { mode: 'logical' } }), take: async n => refs.slice(0, n), all: async () => refs }
    },
    log: function (level, event, line) { (this.entries ??= []).push({ level, event, line }) },
    close: () => rmSync(work, { recursive: true, force: true })
  }
}
