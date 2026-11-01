const MY_EMAIL = "hello@sarahzou.com";

function getContactSheet_() {
  const sheetName = 'Sheet1';
  const sheet = SpreadsheetApp.openById('1EinUDl6zLwktertHIiU23PrA_75Vifdvb8H8s8r1NcE').getSheetByName(sheetName);
  if (!sheet) throw new Error('Contact sheet not found: ' + sheetName);
  return sheet;
}

/**
 * Contact form — google-apps-script-contact.gs
 * Endpoint: NEXT_PUBLIC_GOOGLE_WEB_APP_URL
 *
 * Column layout:
 *  A  Timestamp
 *  B  Name
 *  C  Email
 *  D  Company / website
 *  E  Message
 *  F  Status   ← set to "Clean" to trigger the auto-reply below
 */

// ─────────────────────────────────────────────────────────────
// PART 1: RECEIVE FROM WEBSITE
// ─────────────────────────────────────────────────────────────
function doPost(e) {
  const lock = LockService.getScriptLock();
  let locked = false;
  try {
    const data = (e && e.parameter) || {};
    if (data.website_confirmation) throw new Error('Invalid submission.');
    const name = (data.name || '').toString().trim();
    const email = (data.email || '').toString().trim();
    const message = (data.message || '').toString().trim();
    if (!name || !email || !message) {
      throw new Error('Name, email, and message are required.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Invalid email address.');
    }

    if (name.length > 120 || email.length > 254 || message.length > 8000 || String(data.company || '').length > 500) throw new Error('Field too long.');
    lock.waitLock(30000);
    locked = true;
    const reservation = submissionBudget_(email);
    const sheet = getContactSheet_();
    sheet.appendRow([
      new Date(),           // A: Timestamp
      safeCell_(name),                 // B: Name
      safeCell_(email),                // C: Email
      safeCell_(data.company),   // D: Company / website
      safeCell_(message),              // E: Message
      "Pending",            // F: Status
    ]);

    try { recordSubmission_(reservation); }
    catch (err) { console.error('Saved request; quota accounting failed: ' + err); }
    return ContentService
      .createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    if (locked) lock.releaseLock();
  }
}

// A health check never writes a row or sends email.
function doGet() {
  return ContentService
    .createTextOutput('contact web app is live')
    .setMimeType(ContentService.MimeType.TEXT);
}

// ─────────────────────────────────────────────────────────────
// PART 2: TRIGGERED BY WORKSPACE STUDIO (on sheet edit)
// Attach this as an onChange or onEdit trigger.
// Mark a row's Status column (F) as "Clean" to fire a reply.
// ─────────────────────────────────────────────────────────────
function handleAutomatedChange(e) {
  const sheet   = getContactSheet_();
  const lastRow = sheet.getLastRow();

  if (lastRow < 2) return;
  const startRow = 2; // include older pending rows; skip header row 1
  const range    = sheet.getRange(startRow, 1, (lastRow - startRow + 1), 6);
  const values   = range.getValues();

  for (let i = 0; i < values.length; i++) {
    if (values[i][5] === "Clean") {           // Column F
      processRow(startRow + i, sheet, values[i]);
    }
  }
}

// ─────────────────────────────────────────────────────────────
// PART 3: SEND REPLY
// ─────────────────────────────────────────────────────────────
function processRow(row, sheet, rowData) {
  const name  = rowData[1] || "";   // B
  const email = rowData[2] || "";   // C

  const firstName = name ? name.split(" ")[0].trim() : "there";

  const body = `Hi ${firstName},

Thanks for reaching out — happy to help.

Before I recommend anything, I want to understand your context. If you're open to it, book a 15-minute fit check here: https://calendly.com/sarahxzou/free-consult-15-min (no prep needed).

If you don't see a good time, just reply with 2–3 time windows (and your time zone) and I'll suggest options.

If you prefer email first, reply with:
- Your website link (or your product + target customer)
- Current pricing (or what you're considering)
- What you've tried so far and/or what the goal is right now (e.g., set initial price, improve conversion, reduce churn, plan a price increase)

Either way, I'll point you to the most practical next step.

— Sarah`;

  GmailApp.sendEmail(email, `Re: Your inquiry, ${firstName}`, body, {
    from: MY_EMAIL,
    replyTo: MY_EMAIL,
  });

  sheet.getRange(row, 6).setValue("Replied");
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
