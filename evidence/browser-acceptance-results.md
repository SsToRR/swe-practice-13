# Browser acceptance results

- Environment: headless Chrome with a local Playwright harness, 1 December 2026.
- Result: 9/9 acceptance checks passed; the browser reported no page errors.
- Coverage: free slot, overlap, blocked room, 0-minute input, exact 121-minute error message, start before test clock, adjacent interval, valid 120-minute boundary, and unchanged booking data.

The screenshots use the same 121-minute input before and after the message improvement.

- validation-before.png: original generic duration message.
- validation-after.png: updated maximum and entered value message.
