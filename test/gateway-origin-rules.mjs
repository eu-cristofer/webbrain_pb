import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = path.join(ROOT, 'src', 'chrome');

test('Petrobras gateway Origin rule strips Origin only for the extension itself', async () => {
  let installed = null;
  globalThis.chrome = {
    runtime: { id: 'testextensionid' },
    declarativeNetRequest: { updateSessionRules: async (rules) => { installed = rules; } },
  };
  try {
    const { installGatewayOriginRules } = await import(
      pathToFileURL(path.join(CHROME, 'src', 'gateway-origin-rules.js')).href
    );
    await installGatewayOriginRules();
  } finally {
    delete globalThis.chrome;
  }
  assert.ok(installed, 'session rules were not installed');
  assert.equal(installed.addRules.length, 1);
  const [rule] = installed.addRules;
  assert.deepEqual(installed.removeRuleIds, [rule.id]);
  assert.equal(rule.action.type, 'modifyHeaders');
  assert.deepEqual(rule.action.requestHeaders, [{ header: 'origin', operation: 'remove' }]);
  assert.deepEqual(rule.condition.requestDomains, ['apit.petrobras.com.br']);
  assert.deepEqual(rule.condition.initiatorDomains, ['testextensionid']);
});

test('Origin rule is a no-op without declarativeNetRequest', async () => {
  const { installGatewayOriginRules } = await import(
    pathToFileURL(path.join(CHROME, 'src', 'gateway-origin-rules.js')).href
  );
  await installGatewayOriginRules();
});

test('Chrome manifest and background wire the Origin rule', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(CHROME, 'manifest.json'), 'utf8'));
  assert.ok(manifest.permissions.includes('declarativeNetRequestWithHostAccess'));
  const background = fs.readFileSync(path.join(CHROME, 'src', 'background.js'), 'utf8');
  assert.match(background, /import \{ installGatewayOriginRules \} from '\.\/gateway-origin-rules\.js';/);
  assert.match(background, /^installGatewayOriginRules\(\);$/m);
});

test('Petrobras LiteLLM card defaults to a verified browser-agent model', async () => {
  for (const browser of ['chrome', 'firefox']) {
    const { ADDITIONAL_PROVIDER_DEFAULTS, ADDITIONAL_PROVIDER_UI } = await import(
      pathToFileURL(path.join(ROOT, 'src', browser, 'src', 'providers', 'provider-catalog.js')).href
    );
    const card = ADDITIONAL_PROVIDER_DEFAULTS['petrobras-litellm'];
    assert.equal(card.baseUrl, 'https://apit.petrobras.com.br/ia/texto/v1/litellm/litellm', browser);
    assert.equal(card.apiKeyHeader, 'api-key', browser);
    assert.equal(card.model, 'claude-sonnet-5-5', browser);
    assert.equal(card.contextWindow, 200000, browser);
    assert.ok(ADDITIONAL_PROVIDER_UI['petrobras-litellm'].suggestions.includes('claude-haiku-5-5'), browser);
  }
});
