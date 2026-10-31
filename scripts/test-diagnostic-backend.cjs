const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const test = require('node:test')
const vm = require('node:vm')

// Run deployable source with in-memory services; no real network, sheets, or mail.
function loadScript(filename, options = {}) {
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
    getRange: () => ({ setValues: (rows) => state.headers.push(...rows) }),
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
    PropertiesService: {
      getScriptProperties: () => ({
        getProperty: (key) =>
          ({
            SPREADSHEET_ID: 'test-spreadsheet',
            CONTACT_SHEET_NAME: 'Contact',
            ...options.properties,
          })[key] ?? null,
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

const diagnosticScript = 'google-apps-script-entry-offer.gs'

for (const filename of [diagnosticScript]) {
  test(`${filename} requires an explicit spreadsheet ID before writing`, () => {
    const { context, state } = loadScript(filename, { properties: { SPREADSHEET_ID: '' } })
    assert.equal(result(context.doPost({ parameter: fields })).result, 'error')
    assert.equal(state.sheetReads, 0)
    assert.equal(state.rows.length, 0)
    assert.equal(state.emails.length, 0)
  })
  test(`${filename} opens the configured spreadsheet without an active editor`, () => {
    const { context, state } = loadScript(filename, {
      properties: { SPREADSHEET_ID: ' configured-id ' },
    })
    assert.equal(result(context.doPost({ parameter: fields })).result, 'success')
    assert.deepEqual(state.spreadsheetIds, ['configured-id'])
  })
}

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

function assertDiagnosticRow(state) {
  assert.equal(state.rows.length, 1)
  assert.deepEqual(state.rows[0].slice(1), [...Object.values(fields), 'NEW', ''])
}

test('diagnostic URL-encoded body preserves all fields and reserved characters', () => {
  const { context, state } = loadScript(diagnosticScript)
  const output = context.doPost({
    parameter: {},
    postData: {
      type: 'application/x-www-form-urlencoded;charset=UTF-8',
      contents: new URLSearchParams(fields).toString(),
    },
  })
  assert.equal(result(output).result, 'success')
  assertDiagnosticRow(state)
  assert.equal(state.headers.length, 1)
  assert.equal(state.emails.length, 2)
  assert.equal(state.releases, 1)
})

test('diagnostic multipart preserves parsed fields and literal percent signs', () => {
  const { context, state } = loadScript(diagnosticScript)
  const contents =
    Object.entries(fields)
      .map(
        ([name, value]) =>
          `--boundary\r\nContent-Disposition: form-data; name="${name}"\r\n\r\n${value}\r\n`
      )
      .join('') + '--boundary--\r\n'
  const output = context.doPost({
    parameter: fields,
    postData: { type: 'multipart/form-data; boundary=boundary', contents },
  })
  assert.equal(result(output).result, 'success')
  assertDiagnosticRow(state)
})

const invalidDiagnosticCases = [
  ['missing event', undefined],
  ['blank name', { ...fields, name: ' ' }],
  ['invalid email', { ...fields, email: 'alex@' }],
  ['missing company', { ...fields, company: '' }],
  ['missing message', { ...fields, message: '' }],
]
for (const [label, invalid] of invalidDiagnosticCases) {
  test(`diagnostic rejects ${label} without writing or emailing`, () => {
    const { context, state } = loadScript(diagnosticScript)
    assert.equal(result(context.doPost(invalid && { parameter: invalid })).result, 'error')
    assert.equal(state.sheetReads, 0)
    assert.equal(state.rows.length, 0)
    assert.equal(state.emails.length, 0)
    assert.equal(state.locks, 0)
  })
}

test('diagnostic acknowledges a saved request if notification emails fail', () => {
  const { context, state } = loadScript(diagnosticScript, { emailError: true })
  assert.equal(result(context.doPost({ parameter: fields })).result, 'success')
  assertDiagnosticRow(state)
  assert.equal(state.emails.length, 2, 'confirmation attempted even if internal notification fails')
  assert.equal(state.logs.length, 2)
  assert.equal(state.releases, 1)
  assert.deepEqual(state.operations, ['save', 'release', 'email', 'email'])
})

test('diagnostic releases the sheet lock before sending either notification email', () => {
  const { context, state } = loadScript(diagnosticScript)
  assert.equal(result(context.doPost({ parameter: fields })).result, 'success')
  assert.deepEqual(state.operations, ['save', 'release', 'email', 'email'])
  assert.equal(state.releases, 1, 'finally must not release the lock a second time')
})

test('diagnostic lock timeout returns JSON without saving or releasing an unheld lock', () => {
  const { context, state } = loadScript(diagnosticScript, { lockError: true })
  assert.equal(result(context.doPost({ parameter: fields })).result, 'error')
  assert.equal(state.sheetReads, 0)
  assert.equal(state.emails.length, 0)
  assert.equal(state.releases, 0)
})

test('diagnostic sheet failure is not acknowledged and does not send email', () => {
  const { context, state } = loadScript(diagnosticScript, { appendError: true })
  assert.equal(result(context.doPost({ parameter: fields })).result, 'error')
  assert.equal(state.rows.length, 0)
  assert.equal(state.emails.length, 0)
  assert.equal(state.releases, 1)
  assert.deepEqual(state.operations, ['release'])
})

for (const filename of [diagnosticScript]) {
  test(`${filename} GET health check does not touch sheets or email`, () => {
    const { context, state } = loadScript(filename)
    assert.match(context.doGet().text, /web app is live/)
    assert.equal(state.sheetReads, 0)
    assert.equal(state.rows.length, 0)
    assert.equal(state.emails.length, 0)
  })
}
