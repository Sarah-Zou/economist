/**
 * Diagnostic Note form — google-apps-script-entry-offer.gs
 * Endpoint: NEXT_PUBLIC_PRICING_SESSION_FORM_URL
 *
 * Column layout:
 *  A  Timestamp
 *  B  Name
 *  C  Email
 *  D  Company / website
 *  E  Pricing page URL
 *  F  Message (what they're working through)
 *  G  Stage
 *  H  Category
 *  I  Newsletter opt-in   ("yes" | "")
 *  J  Status              NEW → Replied
 *  K  Notes
 */

const CONFIG = {
  SPREADSHEET_ID: '1vgwKtZGsyHH81lHGQXoZ018vSoxWJ9cq2n0WMi9KXuo',
  SHEET_NAME:   'diagnostic_note_requests',
  FROM_EMAIL:   'hello@sarahzou.com',
  FROM_NAME:    'Sarah Zou',
  NOTIFY_EMAIL: 'sarah@sarahzou.com',
};

// ─────────────────────────────────────────────────────────────
// RECEIVE FROM WEBSITE
// ─────────────────────────────────────────────────────────────
function doPost(e) {
  const lock = LockService.getScriptLock();
  let locked = false;

  try {
    const p = normalizeParams_(e);
    validateRequired_(p);

    lock.waitLock(30000);
    locked = true;

    const reservation = submissionBudget_(p.email);
    const sheet = getSheet_();
    ensureHeaderRow_(sheet);
    const row = sheet.getLastRow() + 1;

    sheet.appendRow([
      new Date(),           // A
      safeCell_(p.name),               // B
      safeCell_(p.email),              // C
      safeCell_(p.company),            // D
      safeCell_(p.pricing_url),        // E
      safeCell_(p.message),            // F
      safeCell_(p.stage),              // G
      safeCell_(p.category),           // H
      p.newsletter_opt_in,  // I
      'NEW',                // J: Status
      '',                   // K: Notes
    ]);

    // Once saved, accounting failure must not turn receipt into an error.
    let sendMail = false;
    const notices = [];
    try {
      sendMail = reservation.budget.emails + 2 <= 40;
      if (sendMail) reservation.budget.emails += 2;
      recordSubmission_(reservation);
    } catch (err) {
      sendMail = false;
      notices.push('Email held: quota accounting failed. Review and reply manually.');
    }
    if (!sendMail && !notices.length) notices.push('Email held: daily mail limit reached. Review and reply manually.');

    // Only sheet writes need serialization; slow email delivery must not block
    // other visitors from saving their requests.
    lock.releaseLock();
    locked = false;

    // The request is accepted once it is saved. Email delivery is best effort:
    // returning an error after saving would invite a duplicate submission.
    // Check execution logs for notification failures and follow up from the sheet.
    try {
      if (sendMail) sendInternalNotification_(p);
    } catch (err) {
      notices.push('Internal notification failed; review Apps Script Executions.');
      console.error('Saved request; internal notification failed: ' + err);
    }
    try {
      if (sendMail) sendConfirmation_(p);
    } catch (err) {
      notices.push('Confirmation failed; reply manually.');
      console.error('Saved request; confirmation email failed: ' + err);
    }

    if (notices.length) {
      try { sheet.getRange(row, 11).setValue(notices.join(' ')); }
      catch (err) { console.error('Could not record mail status: ' + err); }
    }
    return ContentService
      .createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    console.error('doPost error: ' + err);
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);

  } finally {
    if (locked) lock.releaseLock();
  }
}

function doGet() {
  return ContentService
    .createTextOutput('diagnostic note web app is live')
    .setMimeType(ContentService.MimeType.TEXT);
}

// ─────────────────────────────────────────────────────────────
// SHEET HELPERS
// ─────────────────────────────────────────────────────────────
function getSheet_() {
  const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  }
  return sheet;
}

function ensureHeaderRow_(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, 11).setValues([[
      'timestamp', 'name', 'email', 'company', 'pricing_url',
      'message', 'stage', 'category', 'newsletter_opt_in', 'status', 'notes',
    ]]);
    sheet.setFrozenRows(1);
  }
}

// ─────────────────────────────────────────────────────────────
// PARAM PARSING
// ─────────────────────────────────────────────────────────────
function normalizeParams_(e) {
  // Apps Script already parses form fields into e.parameter, including multipart.
  // Only decode a raw body when it is explicitly URL-encoded; multipart text may
  // contain literal percent signs, plus signs, and ampersands that must survive.
  const fromQuery = (e && e.parameter) ? e.parameter : {};
  let fromBody = {};

  const contentType = e && e.postData ? (e.postData.type || '').split(';')[0].trim().toLowerCase() : '';
  if (contentType === 'application/x-www-form-urlencoded' && e.postData.contents) {
    const raw = e.postData.contents.toString();
    raw.split('&').forEach(function (pair) {
      const i = pair.indexOf('=');
      if (i === -1) return;
      const key = decodeURIComponent(pair.slice(0, i).replace(/\+/g, ' '));
      const val = decodeURIComponent(pair.slice(i + 1).replace(/\+/g, ' '));
      fromBody[key] = val;
    });
  }

  const raw = Object.assign({}, fromQuery, fromBody);
  if (raw.website_confirmation) throw new Error('Invalid submission.');

  return {
    name:              clean_(raw.name),
    email:             clean_(raw.email),
    company:           clean_(raw.company),
    pricing_url:       clean_(raw.pricing_url),
    message:           clean_(raw.message),
    stage:             clean_(raw.stage),
    category:          clean_(raw.category),
    newsletter_opt_in: clean_(raw.newsletter_opt_in),
  };
}

function validateRequired_(p) {
  const limits = { name: 120, email: 254, company: 500, pricing_url: 2000, message: 8000, stage: 50, category: 50, newsletter_opt_in: 3 };
  Object.keys(limits).forEach(key => { if (p[key].length > limits[key]) throw new Error('Field too long: ' + key); });
  const missing = [];
  if (!p.name)    missing.push('name');
  if (!p.email)   missing.push('email');
  if (!p.company) missing.push('company');
  if (!p.message) missing.push('message');
  if (missing.length) throw new Error('Missing required fields: ' + missing.join(', '));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) throw new Error('Invalid email address.');
}

function clean_(value) {
  return (value || '').toString().trim();
}

// ─────────────────────────────────────────────────────────────
// EMAILS
// ─────────────────────────────────────────────────────────────

// Internal notification to Sarah — fires immediately on every submission.
function sendInternalNotification_(p) {
  const lines = [
    'New diagnostic note request.',
    '',
    'Name:         ' + p.name,
    'Email:        ' + p.email,
    'Company:      ' + p.company,
    'Pricing page: ' + (p.pricing_url || '(not provided)'),
    'Stage:        ' + (p.stage    || '(not provided)'),
    'Category:     ' + (p.category || '(not provided)'),
    'Newsletter:   ' + (p.newsletter_opt_in === 'yes' ? 'Yes' : 'No'),
    '',
    'What they are working through:',
    p.message,
  ];

  GmailApp.sendEmail(
    CONFIG.NOTIFY_EMAIL,
    'New diagnostic note request — ' + p.name,
    lines.join('\n'),
    { from: CONFIG.FROM_EMAIL, name: CONFIG.FROM_NAME, replyTo: CONFIG.FROM_EMAIL }
  );
}

// Confirmation to the submitter — fires immediately on every submission.
function sendConfirmation_(p) {
  const firstName = p.name ? p.name.split(' ')[0].trim() : 'there';
  const companyLine = p.company ? ' (' + p.company + ')' : '';

  const body = `Hi ${firstName},

Thanks for the request${companyLine} — I'll review your pricing and send a one-page note within 1–2 business days.

Here's what I'll cover:
- The specific gap I see in your pricing or packaging
- A pattern from comparable infrastructure companies
- One concrete thing you can do this week

If your pricing page is publicly available, I'll reference it directly — otherwise I'll work from what you've shared.

I'll be in touch shortly.

— Sarah`;

  GmailApp.sendEmail(
    p.email,
    'Re: Free pricing diagnostic note — ' + firstName,
    body,
    { from: CONFIG.FROM_EMAIL, name: CONFIG.FROM_NAME, replyTo: CONFIG.FROM_EMAIL }
  );
}

// Persistent, lock-protected quotas apply at this public endpoint, not just the site.
// Never store raw email addresses in properties. Reset sender counters daily.
function submissionBudget_(email) {
  const props = PropertiesService.getScriptProperties();
  const day = new Date().toISOString().slice(0, 10);
  let budget = JSON.parse(props.getProperty('FORM_BUDGET') || '{}');
  if (budget.day !== day) {
    Object.keys(props.getProperties()).filter(key => key.indexOf('FORM_SENDER_') === 0)
      .forEach(key => props.deleteProperty(key));
    budget = { day: day, requests: 0, emails: 0 };
  }
  const digest = Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, email.toLowerCase()));
  const senderKey = 'FORM_SENDER_' + digest;
  const senderCount = Number(props.getProperty(senderKey) || 0);
  if (budget.requests >= 100 || senderCount >= 3) {
    throw new Error('Submission limit reached. Please email hello@sarahzou.com.');
  }
  return { props: props, budget: budget, senderKey: senderKey, senderCount: senderCount };
}

function recordSubmission_(reservation) {
  reservation.budget.requests++;
  reservation.props.setProperty('FORM_BUDGET', JSON.stringify(reservation.budget));
  reservation.props.setProperty(reservation.senderKey, String(reservation.senderCount + 1));
}

function safeCell_(value) {
  const text = String(value || '');
  return /^[=+@-]/.test(text) ? "'" + text : text;
}
