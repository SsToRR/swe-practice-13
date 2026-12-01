# Practice 13 evidence

## Focused change

We updated the validation feedback for durations above the 120-minute maximum so the message states the limit and repeats the submitted value. We added exact-message coverage for 121 minutes and kept the 0-minute minimum, 120-minute maximum, availability decisions, and fictional booking records unchanged.

## Public Git history

- Baseline: 8778f703eec3f3c6fce8b1e146cc6c16dbf96b7b
- Code-change commit: 6ef8559125833e638ee77e3c61857c92ac96861c
- PR head: 0f6d8d420626f770a8c8018e84f62d7a509bc4cf
- Merge commit: 27c4bb34e525207b374cf768edc3deeaf0b25ee3

## Issue tracking

- Issue #1: https://github.com/SsToRR/swe-practice-13/issues/1 — assigned to Miras Ibrayev (SsToRR); labels enhancement and validation.
- Issue #2: https://github.com/SsToRR/swe-practice-13/issues/2 — assigned to Miras Ibrayev (SsToRR); label testing.
- Both issues were closed when PR #3 merged. Owners and labels were added after the merge to complete the tracking metadata.

## Browser acceptance

Recorded procedure: run python3 -m http.server 8080, open http://localhost:8080 in headless Chrome, submit the 121-minute request, then run all nine in-page acceptance checks. The recorded result is 9/9 passed with no browser page errors. GitHub showed GitGuardian; the acceptance suite did not run in GitHub CI. See browser-acceptance-results.md.

## Published demo and export

The published Bolt demo is https://smart-campus-room-ch-1wck.bolt.host. Its code-based and low-code views each reported 9/9 after the project was updated to match main. The uncompressed source export is in bolt-export/. Generated dist output and Bolt-internal metadata are omitted.

## Human review and merge

Nurila (SNurila) posted two substantive comments on PR #3, checking the 121-minute message and boundary/data-preservation evidence. GitHub's review-submission list has no formal APPROVED event. PR #3 was merged without a recorded formal approval, so the pre-merge approval gate was missed. We report this as a process deviation; the comments do not count as approval.

The original PR description and this evidence file had stale pre-merge wording after the merge. We corrected the wording afterward. That correction documents the actual history and does not change the original merge sequence.

## Additional GitHub screenshots

- evidence/pr3-merged-summary.png records PR #3 as merged and shows the change summary.
- evidence/pr3-acceptance-diff.png shows the nine acceptance cases in the PR diff, including the 0-, 120-, and 121-minute boundaries and unchanged bookings.

Both screenshots are included in the shared team report.

## Simulated AI review

Security, performance, and test-focused read-only passes found no actionable issue. File/line evidence, severity and classification are recorded in ai-review.md. This simulated AI review did not replace the independent human review.

## Bounded background-agent task and safeguards

We wrote a hypothetical task for Issue #2. No autonomous background agent was launched. The task defines allowed files, local commands, fictional data, required branch/diff/test output/PR description, prohibits secrets/production/deployment/direct-main/merge actions, and requires human approval and rollback. See background-agent-task.md.
