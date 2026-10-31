const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const test = require('node:test')
const vm = require('node:vm')
const ts = require('typescript')

// Exercise the actual TypeScript clients without a browser, network, or extra
// test dependencies. Each load has isolated environment, fetch, and timers.
function loadClient(
  file,
  {
    env = {},
    window,
    fetch = async () => {
      throw new Error('Unexpected fetch')
    },
  } = {}
) {
  const filename = path.join(__dirname, '..', file)
  const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
    fileName: filename,
  }).outputText
  const pendingTimers = new Map()
  const clearedTimers = []
  let nextTimer = 0
  const module = { exports: {} }
  const sandbox = {
    module,
    exports: module.exports,
    process: { env },
    window,
    fetch,
    AbortController,
    URLSearchParams,
    setTimeout(callback, delay) {
      const timer = ++nextTimer
      pendingTimers.set(timer, { callback, delay })
      return timer
    },
    clearTimeout(timer) {
      clearedTimers.push(timer)
      pendingTimers.delete(timer)
    },
  }
  vm.runInNewContext(compiled, sandbox, { filename })
  return {
    client: module.exports,
    pendingTimers,
    expireRequest() {
      assert.equal(pendingTimers.size, 1, 'a request should have one active deadline')
      const [{ callback, delay }] = pendingTimers.values()
      assert.ok(delay > 0 && delay <= 60000, 'requests must have a bounded deadline')
      callback()
    },
    assertTimersCleared() {
      assert.equal(pendingTimers.size, 0, 'request deadline must be removed after settlement')
      assert.equal(clearedTimers.length, 1)
    },
  }
}

function jsonResponse(value, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    type: 'cors',
    json: async () => value,
    text: async () => JSON.stringify(value),
  }
}

function rawResponse(text) {
  return { ok: true, status: 200, json: async () => JSON.parse(text), text: async () => text }
}

const contactFile = 'lib/contactForms.ts'
test('analytics failures cannot interrupt a form acknowledgement or error fallback', () => {
  for (const window of [
    { gtag() { throw new Error('Blocked analytics') } },
    { dataLayer: Object.freeze([]) },
  ]) {
    const { client } = loadClient('lib/analytics.ts', { window })
    assert.doesNotThrow(() => client.trackEvent('generate_lead', { form_name: 'diagnostic_note_request' }))
    assert.doesNotThrow(() => client.trackEvent('form_submission_error', { form_name: 'diagnostic_note_request' }))
  }
})

const endpoint = 'https://example.test/form'
const contactDefault =
  'https://script.google.com/macros/s/AKfycbyM_r8F368DURM5BPZliHGh1cx5NSAijtxWpH98MvVuv9vNBnQpuW9HlygUjz4j2zU7/exec'
const diagnosticDefault =
  'https://script.google.com/macros/s/AKfycbxP8yIR5ayqlbKAJW0uuH0YV6oMoulZkBCxd5T8aoa9AF3XlEP5sfUjefJRKnCxIWBL/exec'

test('static builds use the distinct deployed contact, diagnostic defaults', () => {
  for (const env of [
    {},
    {
      NEXT_PUBLIC_GOOGLE_WEB_APP_URL: ' ',
      NEXT_PUBLIC_PRICING_SESSION_FORM_URL: '',
    },
  ]) {
    const { client } = loadClient(contactFile, { env })
    assert.equal(client.CONTACT_FORM_ENDPOINT, contactDefault)
    assert.equal(client.DIAGNOSTIC_NOTE_ENDPOINT, diagnosticDefault)
    assert.notEqual(client.CONTACT_FORM_ENDPOINT, client.DIAGNOSTIC_NOTE_ENDPOINT)
  }
})

test('public endpoint overrides are respected and trimmed', () => {
  const env = {
    NEXT_PUBLIC_GOOGLE_WEB_APP_URL: ' https://example.test/contact ',
    NEXT_PUBLIC_PRICING_SESSION_FORM_URL: ' https://example.test/diagnostic ',
  }
  const { client } = loadClient(contactFile, { env })
  assert.equal(client.CONTACT_FORM_ENDPOINT, env.NEXT_PUBLIC_GOOGLE_WEB_APP_URL.trim())
  assert.equal(client.DIAGNOSTIC_NOTE_ENDPOINT, env.NEXT_PUBLIC_PRICING_SESSION_FORM_URL.trim())
})

for (const newsletter of [false, true]) {
  test(`diagnostic fields survive URL encoding; newsletter ${newsletter ? 'selected' : 'omitted'}`, async () => {
    const fields = {
      name: 'Zoë & 李 + 100%',
      email: 'test+pricing@example.test',
      company: 'R&D + Growth 50%',
      pricing_url: 'https://example.test/pricing?plan=R%26D&coupon=save+20%',
      message: 'First line: 100% + 20% & more\nSecond line: café 東京',
      stage: 'Revenue > $1M',
      category: 'AI & data',
    }
    if (newsletter) fields.newsletter_opt_in = 'yes'
    const form = new FormData()
    for (const [key, value] of Object.entries(fields)) form.append(key, value)
    let fetchCount = 0
    const harness = loadClient(contactFile, {
      fetch: async (url, options) => {
        fetchCount += 1
        assert.equal(url, endpoint)
        assert.equal(options.method, 'POST')
        assert.equal(options.mode, 'cors', 'an opaque response cannot acknowledge delivery')
        assert.equal(options.credentials, 'omit')
        assert.ok(options.body instanceof URLSearchParams)
        assert.deepEqual(Object.fromEntries(new URLSearchParams(options.body.toString())), fields)
        assert.equal(options.signal.aborted, false)
        return jsonResponse({ result: 'success' })
      },
    })
    await harness.client.submitContactForm(endpoint, form)
    assert.equal(fetchCount, 1)
    harness.assertTimersCleared()
  })
}

const contactFailures = [
  ['service error JSON', () => jsonResponse({ result: 'error', message: 'Sheet is unavailable' })],
  ['missing acknowledgement', () => jsonResponse({})],
  ['null JSON', () => jsonResponse(null)],
  ['HTTP error', () => jsonResponse({ result: 'success' }, 503)],
  ['malformed JSON', () => rawResponse('<html>Failure</html>')],
  ['empty response', () => rawResponse('')],
  ['opaque response', () => ({ ok: false, status: 0, type: 'opaque' })],
  [
    'network error',
    () => {
      throw new TypeError('Failed to fetch')
    },
  ],
]
for (const [label, response] of contactFailures) {
  test(`contact rejects ${label} and removes its deadline`, async () => {
    const harness = loadClient(contactFile, { fetch: async () => response() })
    await assert.rejects(harness.client.submitContactForm(endpoint, new FormData()))
    harness.assertTimersCleared()
  })
}

for (const [file, method, payload] of [
  [contactFile, 'submitContactForm', new FormData()],
]) {
  for (const phase of ['fetch', 'body']) {
    test(`${method} aborts a stalled ${phase} and removes its deadline`, async () => {
      let observedSignal
      let markStarted
      const started = new Promise((resolve) => {
        markStarted = resolve
      })
      const harness = loadClient(file, {
        fetch: async (_url, { signal }) => {
          observedSignal = signal
          const untilAborted = () =>
            new Promise((_resolve, reject) => {
              signal.addEventListener(
                'abort',
                () => reject(new DOMException('Aborted', 'AbortError')),
                { once: true }
              )
              markStarted()
            })
          if (phase === 'fetch') return untilAborted()
          return { ok: true, status: 200, json: untilAborted, text: untilAborted }
        },
      })
      const pending = harness.client[method](endpoint, payload)
      // Wait for the requested phase, including cross-realm promise resolution.
      await started
      const rejected = assert.rejects(pending)
      harness.expireRequest()
      await rejected
      assert.equal(observedSignal.aborted, true)
      harness.assertTimersCleared()
    })
  }
}
