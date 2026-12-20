# Development guide

## Current state
This is a documentation-first repository. There is no package manifest or runnable command yet.

## Planned conventions
- TypeScript and Node.js are the proposed baseline.
- Keep implementation under `src/`.
- Keep product and engineering documentation under `docs/`.
- Select dependencies after reviewing maintenance, license, security, and capability.
- Add tests for new behavior and update existing tests for regressions.

## Commands
No run, build, or test commands are available yet. Add verified package scripts with the first implementation and document their exact invocation here.

## Workflow
1. Read the product and architecture documents.
2. Inspect existing code and current branch state.
3. Preserve correct behavior and make focused changes.
4. Validate network safety boundaries before expanding probe capabilities.
5. Run focused checks and inspect the final diff.
6. Keep documentation aligned with verified behavior.

## Definition of done
Acceptance criteria are met, relevant checks pass, safety constraints are tested, and documented behavior matches the implementation.
