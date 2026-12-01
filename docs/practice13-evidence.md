# Practice 13 evidence

## Focused change

For durations above the 120-minute maximum, the checker now names the limit and repeats the value entered. Booking decisions and the fictional booking dataset are unchanged.

## Browser acceptance

Headless Chrome result: 9/9 passed; no page errors. The cases cover a free interval, overlap, blocked room, 0 minutes, 121 minutes with exact-message assertion, a past start time, adjacent intervals, the 120-minute boundary, and unchanged data.

## Simulated AI review

Security, performance, and test-focused passes found no actionable issue in the focused change. The exact-message regression check and the boundary tests were independently run. This is simulated AI feedback, not a human review.

## Human review

Salamat Nurila is the planned independent reviewer. Her approval remains pending; do not merge before she reviews the pull request and required checks pass.

## Bounded agent task and safeguards

Allowed work: inspect the repository and make a local change on fix/duration-feedback using fictional data. The task forbids secrets, production access, deployment, direct main changes, and merging. Require a readable diff, passing tests, human approval, and a documented rollback before any merge.
