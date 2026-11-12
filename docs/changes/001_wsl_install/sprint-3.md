# Sprint 3 — Add regression coverage for direct custom-header/auth compatibility and WSL install flow

## Goal

Harden the new direct Petrobras LiteLLM path with regression coverage so later provider changes do not silently break custom header/auth behavior or the documented source-build workflow.

## Files

- `test/` provider and settings regression tests
- `README.md` or `docs/providers-and-models.md` only if a final doc correction falls out of test findings

## Reuse

- Reuse any existing provider catalog, provider instance, or request-shape tests before creating new standalone harnesses.
- Reuse existing config export/import or provider settings tests if the direct-endpoint support added persisted settings fields.

## Tests

- Add or extend tests that verify persisted provider config for the direct gateway path.
- Add or extend tests that cover any user-facing auth/header selection exposed in the UI/config.
- Re-run the targeted provider/install-related tests affected by sprints 1 and 2.

## Acceptance

- run all targeted regression tests added or updated for the direct gateway path
- `node --check` on any newly touched JS test files

## Definition of done

- The direct gateway path is covered by regression tests, not just manual setup notes.
- Any persisted settings introduced for direct LiteLLM support are tested.
- All project sprint checkboxes can be completed, leaving the project ready to archive.

## Assumes

Sprint 1 and Sprint 2 are complete, including any config/UI fields and documentation they introduced.
