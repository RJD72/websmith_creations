# WebSmith Creations Development Guide

This file applies to the entire repository. Before beginning development work, read `PROJECT_STATUS.md` and `ROADMAP.md` so the current checkpoint, deferred work, and approved scope are understood.

## Architecture and design principles

- Retain React, Vite, and JavaScript.
- Retain the existing multi-page architecture.
- Preserve the established WebSmith Creations brand identity, including its colour palette, typography, and overall visual character.
- Reuse existing components wherever practical.
- Follow DRY principles and maintain clear separation of concerns.
- Establish and maintain a single source of truth for portfolio project data.
- Prioritize accessibility, security, performance, responsive behaviour, and maintainability.
- Avoid unnecessary dependencies and architectural complexity.
- Avoid unrelated refactoring.
- Work incrementally and preserve existing functionality.
- Explain important architectural decisions and material tradeoffs.

## Development workflow

1. Review `PROJECT_STATUS.md` and `ROADMAP.md` before changing the project.
2. Inspect the affected code and preserve relevant existing behaviour.
3. Keep each change focused on the approved task.
4. Run verification appropriate to the change, including lint and a production build when relevant.
5. Review the diff and verification results before committing.
6. Update `PROJECT_STATUS.md` after a milestone has been completed and verified.

Do not describe a check as passing unless it was completed successfully. Record known limitations or deferred work rather than hiding them.

## Repository and deployment safeguards

- Do not merge into `main` without explicit approval.
- Do not deploy to Hostinger without explicit approval.
- Production deployment is performed manually using the contents of `dist` after local verification.
- Do not commit generated or unrelated changes unless they are explicitly part of the approved task.

