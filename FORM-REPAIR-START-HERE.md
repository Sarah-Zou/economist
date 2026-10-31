# Diagnostic form repair — start here

Status: the owner reported deploying the corrected Google Apps Script on October
31. Its new public URL returns HTTP 200 and the expected health response. Local
website configuration now points to that URL; website publication and a real
submission check are still required. A health response does not verify saving or
email delivery.

## The two files to use

- Corrected backend: [scripts/google-apps-script-entry-offer.gs](scripts/google-apps-script-entry-offer.gs)
- Focused regression checks: `npm run test:diagnostic`

## Find the running Google project

The website folder contains a source copy, not the running Google project.
Open https://script.google.com/home while signed into the account that owns the
form. Alternatively, open the form's destination Google Sheet and choose
**Extensions > Apps Script**. Copy the browser address from the script editor.

Use **Deploy > Manage deployments** to verify that this project owns the current
diagnostic deployment ID:

`AKfycbxP8yIR5ayqlbKAJW0uuH0YV6oMoulZkBCxd5T8aoa9AF3XlEP5sfUjefJRKnCxIWBL`

Do not replace an unrelated project or create a new endpoint accidentally.

## Recover a request before changing anything

Check the destination spreadsheet's `diagnostic_note_requests` tab and the
project's **Executions** for the time of the missing request. A notification
failure can happen after the row has been saved. Do not rerun submissions from
real visitors or send duplicate confirmations during investigation.

## Update the backend

1. Replace the diagnostic project's source with the corrected backend above.
2. Under **Project Settings > Script properties**, add `SPREADSHEET_ID` using
   the destination spreadsheet's ID (the part between `/d/` and `/edit`). The
   deployment owner must have edit access to that sheet.
3. Verify `hello@sarahzou.com` is an available Gmail sending alias for the
   deployment owner. A reply-to address alone does not authorize a From alias.
4. Save. Under **Deploy > Manage deployments**, edit the existing deployment,
   select **New version**, and deploy. Preserve its `/exec` URL and check it
   executes as the owner and permits anonymous website submissions.

Saving source alone does not update a versioned web-app deployment.

## Finish the website repair

Deploy the related local website changes through the existing GitHub Pages
workflow. Backend publication and website publication are separate operations.
Then use an agreed test address for a live request, confirming the success
message, spreadsheet row, internal notification, and visitor confirmation.

Local verification already passed: form regression tests, TypeScript, and
browser tests with external requests intercepted. Those tests do not establish
live spreadsheet writes, inbox delivery, or the cause of a particular lost lead.

The supplied older script has three relevant defects: active-spreadsheet lookup
in a web app, raw multipart bodies parsed as URL-encoded text, and notification
errors turning a saved request into an error response. The corrected backend
uses an explicit spreadsheet ID, parses according to content type, and attempts
both emails independently after saving. It also handles lock acquisition errors.
