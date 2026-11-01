const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const ts = require('typescript')

function load(stored, blocked = false) {
  const module = { exports: {} }
  const window = {}
  const localStorage = {
    getItem() { if (blocked) throw new Error('Storage blocked'); return stored },
    setItem(_key, value) { if (blocked) throw new Error('Storage blocked'); stored = value },
  }
  const context = vm.createContext({ module, exports: module.exports, window, localStorage })
  const source = ts.transpileModule(fs.readFileSync('lib/consent.ts', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText
  vm.runInContext(source, context)
  vm.runInContext(module.exports.CONSENT_BOOTSTRAP, context)
  return { window, client: module.exports, commands: () => window.dataLayer.map(x => Array.from(x)) }
}

for (const stored of ['allow', 'deny', null, 'invalid']) {
  test(`consent ${stored}: initialize before measurement and replay saved choice`, () => {
    const { commands } = load(stored)
    const queue = commands()
    assert.equal(queue[0][0], 'consent')
    assert.equal(queue[0][1], 'default')
    assert.equal(queue[0][2].analytics_storage, 'denied')
    const update = queue.find(x => x[0] === 'consent' && x[1] === 'update')
    if (stored === 'allow' || stored === 'deny') {
      assert.equal(update[2].analytics_storage, stored === 'allow' ? 'granted' : 'denied')
      assert.ok(queue.indexOf(update) < queue.findIndex(x => x[0] === 'config'))
    } else assert.equal(update, undefined)
  })
}

test('visitors can revoke acceptance without reloading', () => {
  const { client, commands } = load('allow')
  client.saveConsent('deny')
  assert.equal(commands().at(-1)[2].analytics_storage, 'denied')
})

test('blocked browser storage does not break consent controls', () => {
  const { client, commands } = load(null, true)
  assert.doesNotThrow(() => client.saveConsent('allow'))
  assert.equal(commands().at(-1)[2].analytics_storage, 'granted')
})
