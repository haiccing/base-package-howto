// base-package-howto's protocol: howto, a how-to's steps run in a scene of
// its own, each an ordinary request, what each answers checked. Linked
// into an mrepo, its config is loaded by the runtime and its actions run.
// The config is the package's; the work is mrepo-base-howto's.
import { run, step, report, reset } from './modules/pear-full-square/mrepo-base-howto/index.js'

// The howto protocol's config: at the runner's mrepo itself (`.`), the
// scene a child below it; a how-to by its key, <org>/<package>/<name>,
// its package in the install's sources. run, its default.
export const protocols = {
  howto: {
    package: 'haiccing/base-package-howto',
    description: 'A how-to\'s steps run in a scene of its own, a child deployed below this mrepo: through, or a step at a time, each line an ordinary request and what it answers checked; its report from the request log.',
    default: 'run',
    actions: {
      run: { uris: ['.'], args: ['howto'], description: 'A how-to run through: the scene thrown away and deployed fresh, then every step, each line and its checks, the first that fails ending it; in words, passed or not, its result attached (howto-run).' },
      step: { uris: ['.'], args: ['howto'], description: 'The next step of a how-to, its lines and what each answered, checked; the first throws the scene away and deploys it fresh; its result attached (howto-run).' },
      report: { uris: ['.'], args: ['howto', 'format?'], description: 'The last run of a how-to, from the request log: every block, each line, its answer, its checks, its time; json (in words, its results attached) or md (a page).' },
      reset: { uris: ['.'], args: ['howto?'], description: 'The scene thrown away: every mrepo below it torn down, deepest first, then the scene; stepping starts again at the first step.' }
    }
  }
}

export const actions = {
  howto: { run, step, report, reset }
}
