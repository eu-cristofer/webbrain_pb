// The Petrobras API gateway answers requests carrying a chrome-extension://
// Origin with an empty 200 body, which breaks every chat call. fetch() cannot
// drop Origin, so a session rule strips it for this extension's own requests.
const STRIP_ORIGIN_RULE_ID = 940001;
const STRIP_ORIGIN_HOSTS = ['apit.petrobras.com.br'];

export async function installGatewayOriginRules() {
  const dnr = globalThis.chrome?.declarativeNetRequest;
  if (!dnr?.updateSessionRules || !chrome.runtime?.id) return;
  try {
    await dnr.updateSessionRules({
      removeRuleIds: [STRIP_ORIGIN_RULE_ID],
      addRules: [{
        id: STRIP_ORIGIN_RULE_ID,
        priority: 1,
        action: {
          type: 'modifyHeaders',
          requestHeaders: [{ header: 'origin', operation: 'remove' }],
        },
        condition: {
          requestDomains: STRIP_ORIGIN_HOSTS,
          initiatorDomains: [chrome.runtime.id],
          resourceTypes: ['xmlhttprequest', 'other'],
        },
      }],
    });
  } catch (e) {
    console.warn('[WebBrain] gateway Origin rule install failed:', e?.message || e);
  }
}
