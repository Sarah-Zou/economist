# Contact form operations

The current source of truth is [Manual steps](../MANUAL-STEPS.md). It records both verified Sheets, public deployment URLs, separate Google deployment instructions, acceptance versus email delivery, reply automation, and recovery.

The static website uses the default endpoints in `lib/contactForms.ts`, optionally overridden at build time by `NEXT_PUBLIC_GOOGLE_WEB_APP_URL` and `NEXT_PUBLIC_PRICING_SESSION_FORM_URL`. Never put credentials in these public variables.
