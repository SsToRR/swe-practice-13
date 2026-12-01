# Pull request record

Title: Improve duration feedback and add 121-minute regression coverage  
Base: main  
Head: fix/duration-feedback  
Status: Merged into main  
URL: https://github.com/SsToRR/swe-practice-13/pull/3  
Merge commit: 27c4bb34e525207b374cf768edc3deeaf0b25ee3

## Summary

- Give requests above 120 minutes a clear message with the limit and entered value.
- Add exact-message coverage for 121 minutes and boundary checks for 0 and 120 minutes.
- Preserve booking decisions and fictional booking data.

## Files changed

README.md, docs/acceptance-criteria.md, docs/practice13-evidence.md, evidence/browser-acceptance-results.md, evidence/validation-before.png, evidence/validation-after.png, and index.html.

## Verification and risks

- Browser acceptance: 9/9 passed in headless Chrome; no page errors.
- GitHub showed GitGuardian; the acceptance suite was run locally, not in GitHub CI.
- Risk: the prototype uses fixed fictional bookings and has no backend; availability logic and booking records were not changed.
- Before/after screenshots and the acceptance table are in evidence/.

## Review record

Salamat Nurila (SNurila) posted two substantive comments. GitHub's review-submission list has no formal APPROVED event. The PR was merged without a recorded formal approval, so the pre-merge approval gate was missed. The PR description was corrected after merge to remove stale wording and state the actual review history.

## Linked issues

- Issue #1: https://github.com/SsToRR/swe-practice-13/issues/1
- Issue #2: https://github.com/SsToRR/swe-practice-13/issues/2
