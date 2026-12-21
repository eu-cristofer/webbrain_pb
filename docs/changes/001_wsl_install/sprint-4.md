# Sprint 4 — Strip the extension Origin for the Petrobras gateway and refresh model presets

## Goal

Make the Petrobras LiteLLM card work from the extension. The gateway answers any request carrying `Origin: chrome-extension://…` with `200 OK` and an empty body (`Content-Length: 0`), which WebBrain reported as "returned invalid JSON in chat response". `fetch()` cannot drop `Origin`, so a `declarativeNetRequest` session rule removes it for this extension's own requests to `apit.petrobras.com.br`.

## Files

- `src/chrome/src/gateway-origin-rules.js` (new): installs the session rule.
- `src/chrome/src/background.js`: installs the rule at service-worker start.
- `src/chrome/manifest.json`: adds `declarativeNetRequestWithHostAccess`.
- `src/chrome/src/providers/openai.js`, `src/chrome/src/providers/azure-openai.js`: the "invalid JSON" error now includes the parse error and a body preview.
- `src/{chrome,firefox}/src/providers/provider-catalog.js`: the Petrobras card defaults to `claude-sonnet-5-5` (200k context) with browser-agent models verified for vision plus tool calls.
- `test/gateway-origin-rules.mjs` (new).

## Tests

- `node --test test/gateway-origin-rules.mjs`
- `npm run test:provider-catalog`
- `npm run test:build-unpacked`

## Acceptance

- The tests above pass.
- Test Connection on the Petrobras LiteLLM card reports Connected from Chrome in WSL.

## Definition of done

- Chat requests to the Petrobras gateway return the model's JSON in the extension.
- Requests from web pages and to other hosts are unaffected.

## Assumes

Sprints 1–3 are complete. Firefox does not send the extension Origin in the same way and is not changed beyond the catalog presets.
