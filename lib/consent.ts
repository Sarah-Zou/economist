export const CONSENT_KEY = 'econova-cookie-consent'
export const CONSENT_SETTINGS_EVENT = 'open-cookie-settings'
export type ConsentStatus = 'allow' | 'deny'

// Runs before hydration and before the external Google tag. Keep this self-contained.
export const CONSENT_BOOTSTRAP = `
(function () {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  var gtag = window.gtag;
  gtag('consent', 'default', {
    ad_storage: 'denied', analytics_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied'
  });
  var stored;
  try { stored = localStorage.getItem('econova-cookie-consent'); } catch (e) {}
  if (stored === 'allow' || stored === 'deny') {
    var value = stored === 'allow' ? 'granted' : 'denied';
    gtag('consent', 'update', {
      ad_storage: value, analytics_storage: value,
      ad_user_data: value, ad_personalization: value
    });
  }
  gtag('js', new Date());
  gtag('config', 'G-BX0JPBNQ5K', { url_passthrough: true });
  gtag('config', 'AW-17632716336');
})();`

export function saveConsent(status: ConsentStatus) {
  try { localStorage.setItem(CONSENT_KEY, status) } catch { /* Storage can be disabled. */ }
  const value = status === 'allow' ? 'granted' : 'denied'
  const settings = { ad_storage: value, analytics_storage: value, ad_user_data: value, ad_personalization: value }
  try {
    if (typeof window.gtag === 'function') window.gtag('consent', 'update', settings)
    else {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push(['consent', 'update', settings])
    }
  } catch { /* Consent UI must remain usable if a tag is blocked. */ }
}
