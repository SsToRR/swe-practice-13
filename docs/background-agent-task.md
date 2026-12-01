# Bounded background-agent task

## Objective

Add or maintain regression coverage for the validation message shown when a user requests 121 minutes.

## Allowed files

- `index.html`
- `docs/acceptance-criteria.md`
- `README.md`
- `evidence/`

## Allowed environment and commands

- Work only on the isolated `fix/duration-feedback` branch.
- Inspect repository files and run the local browser acceptance checks with fictional data.
- Use only the existing runtime and local test tools; do not install packages.
- Save the diff and actual test output for review.

## Boundaries

- Do not read, request, print, or add secrets or personal booking data.
- Do not access production systems, external services, or real booking data.
- Do not deploy, change access settings, push directly to `main`, or merge.
- Keep booking decisions and existing fictional booking records unchanged.

## Required return

Return the branch name, diff, test command and complete observed output, any failures, and a concise pull request description. Mark each review finding with file/line evidence and severity; do not claim tests or checks that were not run.

## Human approval and rollback

Nurila Salamat must independently inspect the diff, verify the findings, and approve before merge. If any required check fails or the change causes a regression, leave the pull request open and record the blocker. Roll back by closing the pull request and reverting the feature commit after human review.
