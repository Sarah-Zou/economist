# Manual steps after the site repairs

The website and Google Apps Script are separate deployments. Publishing GitHub Pages does not update either Google script. The diagnostic test succeeded before this maintenance; the new backend safeguards below still require a Google deployment.

## 1. Update the two existing Google web apps

Do this once for each row. Keep each script in its own existing project.

| Form | Open the destination Sheet, then Extensions > Apps Script | Replace its form code with |
| --- | --- | --- |
| Diagnostic note | [Diagnostic Sheet](https://docs.google.com/spreadsheets/d/1vgwKtZGsyHH81lHGQXoZ018vSoxWJ9cq2n0WMi9KXuo/edit), tab `diagnostic_note_requests` | [Diagnostic script](scripts/google-apps-script-entry-offer.gs) |
| Contact | [Contact Sheet](https://docs.google.com/spreadsheets/d/1EinUDl6zLwktertHIiU23PrA_75Vifdvb8H8s8r1NcE/edit), tab `Sheet1` | [Contact script](scripts/google-apps-script-contact.gs) |

1. Verify **Deploy > Manage deployments** shows the matching endpoint below before editing. Save a copy of the currently working script/version for rollback. Preserve unrelated project files and existing automation.
2. Paste the corresponding complete source file and save. The verified Sheet IDs are already included. **No SPREADSHEET_ID property is required.**
3. Choose **Deploy > Manage deployments > pencil > Version: New version > Deploy**. Saving alone does not update the web app. Keep **Execute as: Me** and **Who has access: Anyone**. Complete Google's authorization if requested.
4. Keep the existing deployment URL. Record the editor URL and new version in your own project notes; the editor URLs are not available in this repository. Do not publish an editor URL containing private tokens.
5. After each deployment, submit one clearly labeled test with your own email through the corresponding site page. Confirm exactly one row arrived and the browser acknowledged receipt. Diagnostic should also send a notification and confirmation; check Notes (K) and Apps Script Executions if either is missing.

Existing endpoints:

- Diagnostic: https://script.google.com/macros/s/AKfycbxP8yIR5ayqlbKAJW0uuH0YV6oMoulZkBCxd5T8aoa9AF3XlEP5sfUjefJRKnCxIWBL/exec
- Contact: https://script.google.com/macros/s/AKfycbyM_r8F368DURM5BPZliHGh1cx5NSAijtxWpH98MvVuv9vNBnQpuW9HlygUjz4j2zU7/exec

Contact saves rows as `Pending`. Its existing reply workflow sends only after status F becomes `Clean`, then changes it to `Replied`. Check the installed trigger/Workspace Studio workflow; use a designated test row to verify this once. Spreadsheet changes made by another script may not fire an edit trigger. If replies are automated through another service, verify that service invokes the handler. Do not mark unreviewed rows Clean in bulk. You can always reply manually and mark Replied.

## 2. Review saved inquiries daily

- Diagnostic: filter status J for `NEW` and inspect Notes K. The new code records mail failures or held mail there while acknowledging the saved request. Follow up manually and mark Replied.
- Contact: review all Pending rows, including older ones. The updated reply handler can find Clean rows anywhere in the sheet.
- Check both `diagnostic_note_requests` and the older `pricing_session_leads` tab for the original missing inquiry. Analytics alone does not identify or recover a visitor's message. A DMARC aggregate report does not establish which form or message failed.

The new endpoint limits are per Google project, per UTC day: 100 saved requests and 3 requests per email address. Diagnostic automatic emails are capped at 40 total (20 submission pairs); later accepted requests still save and require manual follow-up. Rejected attempts retain entries on the website and show an email fallback. These limits and a honeypot reduce abuse; they do not provide verified identity or prevent deliberate quota exhaustion. Watch Executions and Notes, and adjust the numeric limits in the source before deploying if legitimate volume needs more. The script owns its `FORM_BUDGET` and `FORM_SENDER_*` properties; no manual setup is needed.

## 3. Check Cloudflare and Google Search Console

Automated requests were challenged by Cloudflare, including `/sitemap.xml`; this does not prove Googlebot or real visitors are blocked.

- In Search Console, inspect the live home page, `/contact`, and `/diagnostic-note`. Check rendered content and CSS/JavaScript access, then check sitemap fetch status.
- If Search Console fails, correlate the request with Cloudflare Security Events. Adjust the specific rule that challenges verified search crawlers or sitemap requests. Keep unrelated protection enabled.
- The repository now allows `/_next/` assets in robots.txt. If the old robots response persists after deployment, purge that specific URL from Cloudflare's cache and recheck it.

## 4. Check external services once

- Use the visible Substack subscription link to verify the intended newsletter signup page. The diagnostic form now links to actual signup instead of collecting a checkbox that did not subscribe people.
- Open booking on desktop and mobile and confirm Calendly availability. No real appointment was booked by the automated checks.
- In GA Realtime/DebugView, accept cookies and verify page activity and an acknowledged test lead. Automatic `form_submit` is an attempt; `generate_lead` is sent only after backend acknowledgement. The footer's Cookie preferences button lets you change your choice.

## Verification and maintenance

Run `npm run test:site`, `npm run build`, `python scripts/validate-site-export.py`, and `npm run performance:budget` before release. Browser form regression checks run with `npm run test:forms:browser` with an automatically started local static server at port 3100; they intercept submissions and send no mail.

The runtime dependency audit is clean as of this repair. The full audit still reports moderate issues in development tools (linting, glob matching, PDF export). Their suggested automatic fixes include incompatible downgrades; do not use `npm audit fix --force`. A compatible tooling migration remains separate maintenance; these packages are not shipped as a server on GitHub Pages.
