# Sprint 2 — Document WSL build, Chrome loading, and Petrobras direct-endpoint setup

## Goal

Document a complete WSL-first workflow for building WebBrain from source, loading it into Google Chrome, and configuring it to use the Petrobras LiteLLM gateway directly without the shim.

## Files

- `README.md`
- `docs/providers-and-models.md`
- optional small supporting doc under `docs/` if the provider guide would become too crowded

## Reuse

- Reuse existing README install text for `npm run build:chrome` and loading unpacked builds.
- Reuse the provider/model documentation structure and naming already used for local proxies and cloud providers.
- Reuse the repository's existing tone: concise setup steps, no corporate secrets committed, no WSL-specific hacks unless required.

## Tests

- Read the changed docs for consistency with current provider names and build commands.
- If examples reference commands, ensure they match `package.json` scripts.

## Acceptance

- `node --check scripts/build-unpacked.mjs`
- manual doc review against `package.json` and current provider labels in source

## Definition of done

- A developer on this machine can follow the docs to build in WSL and load in Chrome.
- The docs clearly distinguish when to use the direct endpoint versus a shim.
- The direct Petrobras endpoint requirements are explained without storing secrets in the repo.
- Changelog includes one user-visible bullet.

## Assumes

Sprint 1 delivered a real direct-endpoint configuration path worth documenting, and current provider names/labels can be verified in the codebase.
