# Smart Campus Room Availability Checker

A static, client-side reference implementation of the fictional SE-101 availability checker. This repository continues the project from Software Engineering Practice 12 and applies the focused validation-feedback change for Practice 13.

## Run locally

Serve this folder over HTTP:

    python3 -m http.server 8080

Open http://localhost:8080 and select Run all 9 acceptance tests. No package installation is required.

## Published demo and source export

- Published Bolt demo: https://smart-campus-room-ch-1wck.bolt.host
- Uncompressed Bolt source export: bolt-export/
- Generated dist output and Bolt-internal metadata are excluded. No ZIP is used.

## Submission materials

- Shared team report: docs/practice13-team-report.pdf and editable docs/practice13-team-report.docx
- Acceptance results: evidence/browser-acceptance-results.md
- GitHub screenshots: evidence/github-review-merged.png, evidence/github-issues-status.png, evidence/pr3-merged-summary.png, and evidence/pr3-acceptance-diff.png
- AI review: docs/ai-review.md
- Bounded background-agent task: docs/background-agent-task.md

## Change in this practice

Requests above 120 minutes remain invalid. The checker now states the 120-minute maximum and echoes the duration entered. The regression suite checks the exact 121-minute message, the 0- and 120-minute boundaries, and the unchanged booking data.

## Prototype limits

All booking data is fictional and fixed in memory. The page has no backend, account flow, external dependencies, network calls, persistence, or production reservation feature. Do not enter personal or real booking data.

Acceptance criteria and cases are listed in docs/acceptance-criteria.md.
