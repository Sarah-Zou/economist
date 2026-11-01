const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const test = require('node:test')
const vm = require('node:vm')

// Run deployable source with in-memory services; no real network, sheets, or mail.
function loadScript(filename, options = {}) {
  const properties = {};
  const state = {
    rows: [],
    headers: [],
    emails: [],
    logs: [],
    sheetReads: 0,
    locks: 0,
    releases: 0,
    operations: [],
    spreadsheetIds: [],
  }
  const sheet = {
    getLastRow: () => state.rows.length + state.headers.length,
    getRange: () => ({ setValues: (rows) => state.headers.push(...rows), setValue: value => { state.notes = value } }),
    setFrozenRows: () => {},
    appendRow: (row) => {
      if (options.appendError) throw new Error('Sheet write failed')
      state.rows.push(Array.from(row))
      state.operations.push('save')
    },
  }
  const context = vm.createContext({
    console: { error: (message) => state.logs.push(message) },
    ContentService: {
      MimeType: { JSON: 'application/json', TEXT: 'text/plain' },
      createTextOutput: (text) => ({
        text,
        setMimeType(mimeType) {
          this.mimeType = mimeType
          return this
        },
      }),
    },
    Utilities: {
      DigestAlgorithm: { SHA_256: 'sha256' },
      computeDigest: (_algorithm, value) => require('crypto').createHash('sha256').update(value).digest(),
      base64EncodeWebSafe: bytes => Buffer.from(bytes).toString('base64url'),
    },
    PropertiesService: {
      getScriptProperties: () => ({
        getProperty: key => properties[key] ?? null,
        getProperties: () => ({ ...properties }),
        setProperty: (key, value) => { properties[key] = value },
        deleteProperty: key => { delete properties[key] },
      }),
    },
    SpreadsheetApp: {
      getActiveSpreadsheet: () => {
        throw new Error('No active spreadsheet in a web app')
      },
      openById: (id) => {
        state.sheetReads++
        state.spreadsheetIds.push(id)
        if (options.spreadsheetError) throw new Error('Spreadsheet unavailable')
        return {
          getSheetByName: () => (options.missingSheet ? null : sheet),
          insertSheet: () => sheet,
        }
      },
    },
    LockService: {
      getScriptLock: () => ({
        waitLock: () => {
          if (options.lockError) throw new Error('Lock unavailable')
          state.locks++
        },
        releaseLock: () => {
          state.releases++
          state.operations.push('release')
        },
      }),
    },
    GmailApp: {
      sendEmail: (...args) => {
        state.emails.push(args)
        state.operations.push('email')
        if (options.emailError) throw new Error('Email quota exhausted')
      },
    },
  })
  vm.runInContext(fs.readFileSync(path.join(__dirname, filename), 'utf8'), context, { filename })
  return { context, state }
}

const contactScript = 'google-apps-script-contact.gs'

const fields = {
  name: 'Alex García',
  email: 'alex+pricing@example.com',
  company: 'Data & AI = Co',
  pricing_url: 'https://example.com/pricing?tier=a+b&discount=20%25',
  message: 'We raised prices 20%.\nC++ & AI = our focus; 你好.',
  stage: 'seed',
  category: 'data-platform',
  newsletter_opt_in: 'yes',
}

function result(output) {
  assert.equal(output.mimeType, 'application/json')
  return JSON.parse(output.text)
}

test('contact preserves parsed form values and records one pending request', () => {
  const { context, state } = loadScript(contactScript)
  assert.equal(result(context.doPost({ parameter: fields })).result, 'success')
  assert.equal(state.rows.length, 1)
  assert.deepEqual(state.rows[0].slice(1), [
    fields.name,
    fields.email,
    fields.company,
    fields.message,
    'Pending',
  ])
  assert.equal(state.emails.length, 0)
})

test('contact accepts an optional empty company', () => {
  const { context, state } = loadScript(contactScript)
  assert.equal(result(context.doPost({ parameter: { ...fields, company: '' } })).result, 'success')
  assert.equal(state.rows[0][3], '')
})

const invalidContactCases = [
  ['missing event', undefined],
  ['blank name', { ...fields, name: '' }],
  ['invalid email', { ...fields, email: 'invalid' }],
  ['blank message', { ...fields, message: ' ' }],
]
for (const [label, invalid] of invalidContactCases) {
  test(`contact rejects ${label} without accessing the sheet`, () => {
    const { context, state } = loadScript(contactScript)
    assert.equal(result(context.doPost(invalid && { parameter: invalid })).result, 'error')
    assert.equal(state.sheetReads, 0)
    assert.equal(state.rows.length, 0)
  })
}

for (const failure of ['appendError', 'spreadsheetError']) {
  test(`contact returns a JSON error on ${failure}`, () => {
    const { context, state } = loadScript(contactScript, { [failure]: true })
    assert.equal(result(context.doPost({ parameter: fields })).result, 'error')
    assert.equal(state.rows.length, 0)
  })
}

for (const filename of [contactScript]) {
  test(`${filename} GET health check does not touch sheets or email`, () => {
    const { context, state } = loadScript(filename)
    assert.match(context.doGet().text, /web app is live/)
    assert.equal(state.sheetReads, 0)
    assert.equal(state.rows.length, 0)
    assert.equal(state.emails.length, 0)
  })
}
