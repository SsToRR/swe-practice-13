# GitHub issues

## Issue #1 — Clarify duration feedback above 120 minutes

- Status: Closed by merged PR #3
- Owner: Miras Ibrayev (SsToRR)
- Labels: enhancement, validation
- URL: https://github.com/SsToRR/swe-practice-13/issues/1

The checker rejects durations above 120 minutes, but the previous feedback did not identify the maximum or the submitted value.

### Acceptance criteria

- A 121-minute request remains invalid.
- The message states the 120-minute maximum and echoes the entered duration.
- Requests from 1 through 120 minutes keep their existing decisions.
- Booking decisions and existing booking data remain unchanged.

## Issue #2 — Add regression coverage for the 121-minute limit

- Status: Closed by merged PR #3
- Owner: Miras Ibrayev (SsToRR)
- Labels: testing
- URL: https://github.com/SsToRR/swe-practice-13/issues/2

Add a regression case for the maximum-duration boundary.

### Acceptance criteria

- Duration 0 is rejected with clear feedback.
- Duration 120 is accepted when the slot does not overlap an existing booking.
- Duration 121 is rejected with the exact maximum-and-entered-value message.
- Overlap, blocked-room, adjacent-interval, future-start, and booking-immutability cases continue to pass.

Owners and labels were added after the issues had been closed by PR #3; they were not present during initial triage.
