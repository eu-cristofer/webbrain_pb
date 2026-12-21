# 001_wsl_install

This project tracks the work needed to make WebBrain installable and testable from a WSL-based development workflow using a corporate Petrobras LiteLLM/Azure gateway directly, without relying on a local bearer-to-`api-key` shim. The goal is to keep Chrome loading from source straightforward while making the provider path and docs compatible with this environment.

# 001_wsl_install — Loop Protocol

Each run MUST:
1. Read this README top to bottom. Pick the FIRST sprint whose checkbox is `[ ]`.
    Never skip ahead; never start a sprint whose predecessor is unchecked.
2. Open its sprint-N.md and verify the "Assumes" line against the code. If an
   assumption fails, fix forward only if trivial; otherwise write
   `BLOCKED: <reason>` under the tracker line and STOP (do not tick).
3. Implement exactly the sprint's scope (via `/sprint-loop next <project>` or
   `/sprint-loop run <project>`: the hosted drafter drafts, the orchestrator
   reviews/applies). Resist scope creep.
4. Run the sprint's Acceptance commands — all must pass.
5. Update the changelog (one bullet per user-visible change).
6. Tick the checkbox `[x]` and append `— done YYYY-MM-DD`.
7. Commit in one commit: `<NNN_project-slug> sprint N: <title>`.
8. When all sprints are checked, mark the project `Status: ready to archive` and
   archive it later with `/sprint-loop archive <project>`.

- [x] [Sprint 1 — Add direct LiteLLM gateway compatibility in the OpenAI-compatible provider path](./sprint-1.md) — done 2026-11-12
- [x] [Sprint 2 — Document WSL build, Chrome loading, and Petrobras direct-endpoint setup](./sprint-2.md) — done 2026-11-12
- [x] [Sprint 3 — Add regression coverage for direct custom-header/auth compatibility and WSL install flow](./sprint-3.md) — done 2026-11-12
- [x] [Sprint 4 — Strip the extension Origin for the Petrobras gateway and refresh model presets](./sprint-4.md) — done 2026-11-26

Status: ready to archive
