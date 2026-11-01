# Site review — November 1, 2026

**Remediation:** the six numbered source-code findings below have been repaired.
The runtime dependency audit is clean; backend abuse limits, mail-failure Notes,
and a real newsletter signup link are included. Google deployment and account
checks remain manual: see [Manual steps](MANUAL-STEPS.md). The review below is the
historical evidence, not a description of the repaired source.

The core site builds and renders successfully. The diagnostic request flow now
works in production, and a direct contact-backend test saved a row. Remaining
risks are concentrated in receipt verification, analytics initialization,
crawler access, and maintaining the separately deployed Google scripts.

This review did not publish fixes or change production settings.

## Scope and evidence

- Reviewed the application shell, primary landing/service pages, diagnostic and
  contact flows, booking integration, newsletter integration, wiki/fundraising
  templates, sitemap/robots configuration, and deployment/test tooling.
- Production Next build passed: 152 generated routes, including non-HTML routes.
- Crawled 148 exported HTML files for local references, assets, section anchors,
  titles/descriptions, canonical tags, headings, and main landmarks.
- All 140 sitemap URLs have corresponding exported HTML files.
- TypeScript and all 29 focused diagnostic regression tests passed.
- Local browser checks covered `/`, `/consulting`, `/about`, `/diagnostic-note`,
  `/contact`, `/book`, `/newsletter`, `/free-tools`, `/wiki`, `/fundraising`, and
  `/privacy` at 390px and 1440px. No horizontal overflow, failed loaded images,
  or JavaScript exceptions were recorded. Home-page screenshots were inspected.
- Existing performance budgets passed; sampled critical raw payloads were
  approximately 639–760 KiB. This is an asset-budget check, not a Core Web Vitals
  measurement or a mobile-network performance guarantee.
- Browser tests mocked external traffic. Calendly availability, actual bookings,
  Substack subscriptions, Google Ads attribution, keyboard/screen-reader coverage,
  and a complete external-citation audit remain unverified.
- Direct live requests to the home, contact, diagnostic, booking, and sitemap
  URLs received Cloudflare challenges. Live `robots.txt` was readable. This does
  not prove ordinary visitors or verified Googlebot receive the same challenge.

The build used the working tree. Contact and Matchmaker have pre-existing local
changes that are NOT published. Published contact behavior was reviewed separately
at commit `435c8892`; it must not be confused with the locally repaired component.

## Findings, in recommended order

### 1. High: published contact form can claim success when saving fails

**Evidence:** the published `components/ContactForm.tsx` posts with `mode:
'no-cors'`, ignores the response, records `generate_lead`, and navigates to the
thank-you page. The backend currently works in the successful test, but a future
quota, permission, or spreadsheet error can still produce a false confirmation.

**Action:** publish the prepared contact-only change that uses the shared
acknowledgement-checking client, retains entries after failure, and prevents
duplicate pending submissions. Add a populated email fallback like the diagnostic
form. Verify both a successful save and a mocked backend rejection before release.

**Source:** published `components/ContactForm.tsx`, lines 28–43. The working copy
already differs; publishing is still required.

### 2. Medium: returning visitors' saved cookie acceptance is dropped

**Evidence:** `CookieConsentBanner.tsx:12` returns when `gtag` is unavailable.
Its mount effect reads the stored choice only once (`:35–40`). The layout defines
`gtag` later using `lazyOnload` (`app/layout.tsx:78–99`). With a saved `allow`
preference, all 22 local page/viewport checks queued only `consent/default/denied`;
none queued the saved acceptance update. The banner stays hidden.

**Impact:** analytics and advertising measurement may remain consent-denied for
returning visitors who accepted. Reports may underrepresent consenting visitors
and conversions. This is separate from whether a form actually saves.

**Action:** initialize the consent queue synchronously before measurement commands,
then replay the saved preference deterministically. Queue early events using the
same gtag command format. Add returning-visitor and early-click tests. Provide an
always-available cookie-preferences link so users can change a stored choice.

**Reference:** https://developers.google.com/tag-platform/security/guides/consent

### 3. Medium: robots.txt blocks the site's rendering assets

**Evidence:** `app/robots.ts:11` and the live `/robots.txt` disallow `/_next/`.
The generated HTML loads CSS and JavaScript from this prefix.

**Impact:** compliant crawlers cannot fetch those resources. Server-rendered text
still exists, but crawlers cannot render the intended layout and client behavior.

**Action:** allow `/_next/static/` or remove the broad `/_next/` exclusion; retain
only exclusions that are actually needed. Verify rendered pages with Search
Console URL Inspection after deployment.

**Reference:** https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics

### 4. Medium: the working backend source and successful Google deployment differ

**Evidence:** the deployed diagnostic script was repaired with an explicit Sheet
ID, while `scripts/google-apps-script-entry-offer.gs:101` still requires a
`SPREADSHEET_ID` Script property. Earlier failures in this chat repeatedly returned
the missing-property error. Local instructions also retain earlier incident status.

**Impact:** copying the repository script into Google again without configuring
the property could recreate the incident. A GitHub deployment does not deploy
Apps Script; source changes in Google do not automatically update a versioned web
app either.

**Action:** reconcile the canonical backend source with the deployed configuration.
Record the project editor URL, deployment URL/version, destination Sheet/tab, and
configuration method in one operational document. Prefer retaining the Sheet ID
in Script properties once it is configured and verified, rather than proliferating
different copies of the script. Reverify after each backend deployment.

### 5. Medium: multiple main landmarks on 13 generated pages

**Evidence:** the root layout already wraps every page in `<main>` at
`app/layout.tsx:102`. Several page/template components add another `<main>`:
`app/consulting/page.tsx:61`, `app/free-tools/page.tsx:56`, `app/wiki/page.tsx:56`,
`components/newsletter/NewsletterIndexLayout.tsx:10`, and
`components/wiki/WikiAreaHub.tsx:98`, plus service pages and other wiki hubs.

**Impact:** screen-reader landmark navigation gets redundant/nested main regions.

**Action:** keep one main landmark in the root layout and use sections/divs in
those templates. Add a skip-to-content link and verify keyboard focus behavior.
Five newsletter articles also contain a second H1 inside a hidden header; this is
cleanup rather than a confirmed visible-heading or screen-reader failure.

### 6. Low: one broken citation URL and four broken section targets

**Evidence:** generated HTML contains the relative URL `PricingforProfit.com`,
which resolves under the wiki instead of opening an external site. Source:
`content/wiki/concepts/value-and-customers/value-decoder-framework.md:37`.

Broken fragments:

- `/wiki/pricing/packaging-and-bundling#bundling`
- `/wiki/pricing/packaging-and-bundling/packaging#fencing-vs-laddering`
- `/wiki/pricing/value-and-customers/economic-value-estimation#reference-value`
- `/wiki/pricing/value-and-customers/economic-value-estimation#next-best-competitive-alternative-nbca`

**Action:** verify the citation's intended external destination and use its full
HTTPS URL. Point section links to actual rendered IDs or add stable target IDs.

The existing source-only audit reported five missing newsletter images, but the
generated HTML/assets resolved correctly. Those are audit false positives, not
confirmed missing production images.

## Additional operational checks

- **Email reliability:** diagnostic requests are saved before best-effort emails.
  A successful form response proves acceptance, not inbox delivery. The user
  confirmed the diagnostic test worked. Contact requests enter `Pending`; its
  separate reply automation depends on `Clean` status. Maintain a Sheet review
  process so an email/automation failure cannot silently hide a saved lead.
- **Public form abuse:** the diagnostic handler sends two emails per valid request
  and has no application-level rate limit, challenge verification, or deduplication
  in the reviewed source. Abuse could consume mail/script quotas and affect real
  inquiries. No abuse test was performed. Review protection at the actual public
  Apps Script endpoint; protecting only the website does not protect that URL.
- **Cloudflare:** inspect Security Events and Search Console before changing rules.
  My automated requests were challenged, including `/sitemap.xml`. Do not disable
  site protection globally or assume Googlebot is blocked based on this alone.
- **Dependency maintenance:** `npm audit --omit=dev` reported 18 dependency findings
  (1 critical, 10 high, 3 moderate, 4 low). Next.js 14.1.0 and next-mdx-remote 5.0.0
  warrant an upgrade plan. Several advisories concern server-side features absent
  from this GitHub Pages static deployment; the count is NOT evidence that the
  public static site is exploitable. Assess build/development exposure and relevant
  paths before selecting upgrades; do not blindly run `npm audit fix --force`.
- **Newsletter opt-in:** the diagnostic checkbox is saved in the Sheet; the reviewed
  script does not subscribe that address to Substack. Confirm a manual or external
  workflow fulfills this promise. No new subscription was created during review.

## Presentation assessment

The homepage has a clear audience, a consistent visual identity, and a visible
primary diagnostic CTA on desktop and mobile. The tested routes did not show
viewport overflow. The site does not need a broad redesign to address this
incident; reliability and measurement should come first.

## Review artifacts

- `reports/site-review-crawl.json`: generated-page references and structure.
- `reports/site-review-browser.json`: route/viewport checks and consent commands.
- `reports/site-review-home-390.png` and `reports/site-review-home-1440.png`:
  inspected home screenshots.

Suggested sequence: publish contact receipt verification; fix consent initialization;
correct robots rules; reconcile backend deployment documentation; then clean up
landmarks/links and schedule dependency and anti-abuse work. No new production
deployments were made as part of this review.
