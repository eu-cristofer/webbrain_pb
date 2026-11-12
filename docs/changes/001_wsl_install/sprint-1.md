# Sprint 1 — Add direct LiteLLM gateway compatibility in the OpenAI-compatible provider path

## Goal

Make the existing OpenAI-compatible provider path work against the Petrobras LiteLLM gateway directly, without requiring a local shim. The resulting configuration must support a custom base URL plus the gateway's required authentication/header shape while preserving existing behavior for ordinary bearer-token OpenAI-compatible endpoints.

## Files

- `src/chrome/src/providers/openai.js`
- `src/firefox/src/providers/openai.js`
- `src/chrome/src/ui/` (only if the provider settings UI needs an explicit auth/header control)
- `src/firefox/src/ui/` (mirror any shared UI/config change)
- `docs/providers-and-models.md`
- `test/` focused provider tests that cover the new request shape

## Reuse

- Reuse the existing OpenAI-compatible provider implementation and its request-building path instead of adding a duplicate provider.
- Reuse existing provider config serialization/deserialization patterns so settings migration stays compatible.
- Reuse current provider-related tests and request-shape probes as the base for regression coverage.

## Tests

- Extend existing provider tests or add a small request-shape regression test proving:
  - default OpenAI-compatible endpoints still send Bearer auth unchanged;
  - the new direct LiteLLM configuration can send the gateway-specific header/auth shape;
  - base URL normalization still works.
- Run syntax checks on touched JS files.

## Acceptance

- `node --check src/chrome/src/providers/openai.js`
- `node --check src/firefox/src/providers/openai.js`
- run the targeted provider regression test(s) added or updated in `test/`

## Definition of done

- A direct Petrobras LiteLLM configuration is possible without the shim.
- Chrome and Firefox implementations stay aligned unless a browser-specific limitation is explicitly documented.
- Existing generic OpenAI-compatible setups keep working by default.
- Changelog includes one user-visible bullet.

## Assumes

The repo already contains a shared OpenAI-compatible provider path in both Chrome and Firefox builds, and there is an existing test location suitable for provider request-shape regressions.
