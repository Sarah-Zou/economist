const assert = require('node:assert/strict')
const puppeteer = require('puppeteer')

// Starts an isolated local static server, or uses an explicit local BASE_URL.
// All external requests are blocked or mocked, so these tests never send leads.
const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:3100'
const baseOrigin = new URL(baseUrl).origin
assert.ok(
  ['localhost', '127.0.0.1', '[::1]'].includes(new URL(baseUrl).hostname),
  'Use a local test server'
)

function deferred() {
  let resolve
  const promise = new Promise((done) => {
    resolve = done
  })
  return { promise, resolve }
}

async function installMocks(page) {
  const submissions = []
  const localRequests = []
  const queue = []
  const errors = []
  await page.setRequestInterception(true)
  page.on('request', async (request) => {
    try {
      const url = new URL(request.url())
      if (url.origin === baseOrigin) {
        localRequests.push(request.url())
        assert.ok(['GET', 'HEAD'].includes(request.method()), 'Unexpected local write request')
        await request.continue()
      } else if (url.hostname === 'script.google.com' && request.method() === 'POST') {
        const entry = { url: request.url(), body: request.postData(), headers: request.headers() }
        submissions.push(entry)
        const scenario = queue.shift()
        if (!scenario) {
          await request.abort('blockedbyclient')
          throw new Error('An unexpected form submission was blocked')
        }
        scenario.seen.resolve(entry)
        const response = await scenario.release.promise
        if (response.networkError) {
          await request.abort('failed')
        } else {
          await request.respond({
            status: response.status || 200,
            contentType: 'application/json',
            headers: { 'Access-Control-Allow-Origin': baseOrigin },
            body: response.raw ?? JSON.stringify(response.body),
          })
        }
      } else {
        // Includes analytics, fonts, third-party widgets, redirects, and all
        // non-POST Apps Script traffic. None may leave the local test browser.
        await request.abort('blockedbyclient')
      }
    } catch (error) {
      errors.push(error)
      if (!request.isInterceptResolutionHandled()) await request.abort('failed')
    }
  })
  return {
    submissions,
    localRequests,
    next(response) {
      const scenario = { seen: deferred(), release: deferred() }
      queue.push(scenario)
      if (response) scenario.release.resolve(response)
      return { seen: scenario.seen.promise, release: scenario.release.resolve }
    },
    assertClean() {
      assert.equal(queue.length, 0, 'Every expected submission must occur')
      assert.deepEqual(errors, [], 'Request interception errors')
    },
  }
}

async function go(page, route) {
  const response = await page.goto(new URL(route, baseUrl).href, {
    waitUntil: 'networkidle0',
    timeout: 90000,
  })
  assert.equal(response.status(), 200, `${route} should load`)
}

async function fill(page, selector, value) {
  // Native validation can focus and smoothly scroll to another field. Locators
  // wait for visible, stable inputs before typing, avoiding a viewport race.
  await page.locator(selector).fill(value)
}

async function settleUi(page) {
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  )
}

async function assertRetained(page, fields, formSelector = 'form') {
  const actual = await page.$eval(formSelector, (form) => Object.fromEntries(new FormData(form)))
  assert.deepEqual(actual, fields)
}

async function testDiagnostic(page, mocks) {
  await go(page, '/diagnostic-note')
  const submit = 'form button[type="submit"]'
  const startingCount = mocks.submissions.length
  await page.click(submit)
  await settleUi(page)
  assert.equal(await page.$eval('#dn-name', (node) => node.validity.valueMissing), true)
  assert.equal(mocks.submissions.length, startingCount, 'Required fields must prevent a request')

  const fields = {
    website_confirmation: '',
    name: 'Zoë 李 + 100% & Co',
    email: 'qa+diagnostic@example.test',
    company: 'R&D + Growth 50%',
    pricing_url: 'https://example.test/pricing?plan=R%26D&coupon=save+20%',
    message: '100% + 20% & more\nSecond line: café 東京',
    stage: 'seed',
    category: 'ai-infra-api',
  }
  for (const name of ['name', 'company', 'pricing_url', 'message'])
    await fill(page, `[name="${name}"]`, fields[name])
  await page.select('#dn-stage', fields.stage)
  await page.select('#dn-category', fields.category)
  await fill(page, '#dn-email', 'invalid-email')
  await page.click(submit)
  await settleUi(page)
  assert.equal(await page.$eval('#dn-email', (node) => node.validity.typeMismatch), true)
  assert.equal(mocks.submissions.length, startingCount, 'Invalid email must prevent a request')
  await fill(page, '#dn-email', fields.email)

  // Keep the first response pending to verify both disabled UI and the guard
  // against repeated submit events while the first request is in progress.
  const pending = mocks.next()
  await page.click(submit)
  const firstRequest = await pending.seen
  assert.deepEqual(Object.fromEntries(new URLSearchParams(firstRequest.body)), fields)
  assert.match(firstRequest.headers['content-type'], /^application\/x-www-form-urlencoded/)
  assert.equal(await page.$eval(submit, (node) => node.disabled), true)
  assert.equal(
    await page.$eval('body', (node) => node.textContent.includes('Request received')),
    false
  )
  await page.$eval('form', (form) => form.requestSubmit())
  await settleUi(page)
  assert.equal(
    mocks.submissions.length,
    startingCount + 1,
    'A pending request must not be duplicated'
  )
  pending.release({ body: { result: 'error', message: 'Test backend rejection' } })
  await page.waitForFunction(
    () =>
      document.querySelector('[role="alert"]') &&
      !document.querySelector('form button[type="submit"]').disabled
  )
  await assertRetained(page, fields)

  const fallbackHref = await page.$eval('[role="alert"] a', (link) => link.href)
  const fallback = new URL(fallbackHref)
  assert.equal(fallback.pathname, 'hello@sarahzou.com')
  const fallbackBody = fallback.searchParams.get('body')
  for (const value of Object.values(fields)) {
    assert.ok(fallbackBody.includes(value), 'Email fallback must preserve the submitted details')
  }

  assert.equal(await page.$('#dn-newsletter'), null)
  assert.ok(await page.$('a[href="https://sarahzou.substack.com/subscribe"]'))
  for (const [label, response] of [
    ['HTTP failure', { status: 503, body: { result: 'success' } }],
    ['non-JSON response', { raw: '<html>Service failure</html>' }],
    ['network failure', { networkError: true }],
  ]) {
    const retry = mocks.next(response)
    await page.click(submit)
    const request = await retry.seen
    assert.deepEqual(Object.fromEntries(new URLSearchParams(request.body)), fields)
    await page.waitForFunction(
      () =>
        document.querySelector('[role="alert"]') &&
        !document.querySelector('form button[type="submit"]').disabled
    )
    await assertRetained(page, fields)
    assert.equal(new URL(page.url()).pathname, '/diagnostic-note', label)
    assert.equal(
      await page.$eval('body', (node) => node.textContent.includes('Request received')),
      false,
      label
    )
  }
  // A founder can also clear optional details and submit just the four required fields.
  await fill(page, '#dn-pricing-url', '')
  await page.select('#dn-stage', '')
  await page.select('#dn-category', '')
  assert.equal(await page.$eval('form', (form) => form.checkValidity()), true)
  const success = mocks.next({ body: { result: 'success' } })
  await page.click(submit)
  const submitted = await success.seen
  assert.deepEqual(Object.fromEntries(new URLSearchParams(submitted.body)), {
    ...fields,
    pricing_url: '',
    stage: '',
    category: '',
  })
  await page.waitForFunction(() => document.body.textContent.includes('Request received'))
  assert.equal(await page.$('#dn-email'), null, 'Confirmed success replaces the form')
  assert.notEqual(firstRequest.url, '', 'A deployment URL must be present')
  console.log(
    'PASS diagnostic: native validation, exact field encoding, subscription link, pending guard, four failure/retry paths, confirmed success'
  )
  return firstRequest.url
}

async function testContact(page, mocks, diagnosticUrl) {
  await go(page, '/contact')
  const initialCount = mocks.submissions.length
  await page.click('#submit-btn')
  await settleUi(page)
  assert.equal(await page.$eval('#name-input', (node) => node.validity.valueMissing), true)
  assert.equal(mocks.submissions.length, initialCount)
  const fields = {
    website_confirmation: '',
    name: 'Contact QA + 100%',
    email: 'qa+contact@example.test',
    company: '',
    message: 'R&D + plans\nUnicode café 東京',
  }
  await fill(page, '#name-input', fields.name)
  await fill(page, '#message-textarea', fields.message)
  await fill(page, '#email-input', 'invalid-email')
  await page.click('#submit-btn')
  await settleUi(page)
  assert.equal(await page.$eval('#email-input', (node) => node.validity.typeMismatch), true)
  assert.equal(mocks.submissions.length, initialCount)
  await fill(page, '#email-input', fields.email)

  const failure = mocks.next()
  await page.click('#submit-btn')
  const failedRequest = await failure.seen
  assert.notEqual(
    failedRequest.url,
    diagnosticUrl,
    'General contact and diagnostic must use their respective services'
  )
  assert.deepEqual(Object.fromEntries(new URLSearchParams(failedRequest.body)), fields)
  assert.equal(await page.$eval('#submit-btn', (node) => node.disabled), true)
  assert.equal(new URL(page.url()).pathname, '/contact')
  failure.release({ body: { result: 'error' } })
  await page.waitForFunction(
    () =>
      document.querySelector('#form-status')?.textContent.includes('We could not confirm receipt') &&
      !document.querySelector('#submit-btn').disabled
  )
  await assertRetained(page, fields)
  assert.equal(new URL(page.url()).pathname, '/contact', 'Unconfirmed submission must not redirect')

  const success = mocks.next()
  await page.click('#submit-btn')
  await success.seen
  assert.equal(new URL(page.url()).pathname, '/contact', 'Pending submission must not redirect')
  const navigation = page.waitForNavigation({ waitUntil: 'networkidle0', timeout: 90000 })
  success.release({ body: { result: 'success' } })
  await navigation
  assert.equal(new URL(page.url()).pathname.replace(/\/$/, ''), '/contact/thanks')
  console.log(
    'PASS contact: native validation, optional company, pending state, failure retains values, redirect only after acknowledgement'
  )
}

async function main() {
  const server = process.env.BASE_URL ? null : await require('./local-static-server.cjs')()
  let browser
  try { browser = await puppeteer.launch({ headless: true }) }
  catch (error) { server?.close(); throw error }
  try {
    const page = await browser.newPage()
    page.setDefaultTimeout(20000)
    await page.setViewport({ width: 1280, height: 1000 })
    const mocks = await installMocks(page)
    const diagnosticUrl = await testDiagnostic(page, mocks)
    await testContact(page, mocks, diagnosticUrl)
    await page.evaluate(() => localStorage.setItem('econova-cookie-consent', 'allow'))
    await go(page, '/')
    const commands = await page.evaluate(() => window.dataLayer.map(command => Array.from(command)))
    const allowed = commands.findIndex(command => command[0] === 'consent' && command[1] === 'update' && command[2].analytics_storage === 'granted')
    const configured = commands.findIndex(command => command[0] === 'config')
    assert.ok(allowed >= 0 && allowed < configured, 'Saved consent must precede measurement configuration')
    assert.equal(await page.$('[aria-label="Cookie consent"]'), null)
    await page.evaluate(() => [...document.querySelectorAll('footer button')].find(button => button.textContent === 'Cookie preferences').click())
    await page.waitForSelector('[aria-label="Cookie consent"]')
    await page.click('[aria-label="Cookie consent"] button:last-child')
    assert.equal(await page.evaluate(() => localStorage.getItem('econova-cookie-consent')), 'deny')
    const lastConsent = await page.evaluate(() => [...window.dataLayer].reverse().find(command => command[0] === 'consent'))
    assert.equal(lastConsent[2].analytics_storage, 'denied')
    await page.focus('a[href="#main-content"]')
    await page.keyboard.press('Enter')
    assert.equal(await page.evaluate(() => document.activeElement.id), 'main-content')
    const legacyBundles = await page.$$eval('script[nomodule]', scripts => scripts.map(script => script.src))
    assert.ok(legacyBundles.length > 0, 'Next should expose the legacy fallback separately')
    assert.ok(legacyBundles.every(src => !mocks.localRequests.includes(src)), 'Supported browsers must skip legacy bundles excluded from the performance budget')
    console.log('PASS consent and keyboard: returning choice before measurement, reopen and revoke, skip-to-content focus')
    mocks.assertClean()
    console.log(
      `PASS all browser form checks (${mocks.submissions.length} intercepted submissions; zero external requests allowed)`
    )
  } finally {
    await browser.close()
    server?.close()
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
