# Motivation — 001_wsl_install

## Problem

WebBrain already supports OpenAI-compatible endpoints and can be loaded from source in Chrome, but the current repo guidance does not cover a WSL-first install workflow against a corporate Petrobras LiteLLM gateway. In this environment, the gateway uses corporate TLS, VPN routing, and `api-key` authentication rather than the more common OpenAI-style bearer token. A local shim exists, but the user explicitly wants to run without it.

## Approach

The project is split into three shippable steps:

1. make the provider path accept the direct Petrobras LiteLLM gateway shape without forcing the shim;
2. document the WSL build/load/test flow for Chrome and the required environment assumptions;
3. add focused regression coverage so the new path does not quietly break later.

This order keeps the repo usable after each sprint: first enable the behavior, then document it, then lock it in with tests.

## Key decisions

- 2026-11-12 — Scope direct support around the existing OpenAI-compatible provider path instead of introducing a new Petrobras-specific provider card unless the code proves that unavoidable.
- 2026-11-12 — Treat WSL + Chrome load-from-source as a first-class documented developer workflow.
- 2026-11-12 — Prefer direct gateway support over a local shim because the user's stated goal is testing without the shim.

## Risks

- The current provider abstraction may assume Bearer auth too deeply, requiring broader changes than expected.
- Browser extension networking constraints may differ between Chrome and Firefox when custom headers or direct HTTPS endpoints are used.
- Corporate TLS and VPN specifics may be reproducible only partially in automated tests.
- Documentation could drift from real UI labels or provider-card names if implementation changes mid-project.
