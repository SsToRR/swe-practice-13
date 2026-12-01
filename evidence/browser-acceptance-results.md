# Browser acceptance results

## Recorded procedure

1. Serve the static page: `python3 -m http.server 8080`.
2. Open `http://localhost:8080` in headless Chrome.
3. Submit the 121-minute request with a future start time.
4. Click **Run all 9 acceptance tests**.

**Recorded output:** `Acceptance result: 9/9 passed.`  
**Browser page errors:** none.  
**Failures:** none recorded.  
The acceptance suite ran locally; it did not run as GitHub CI.

| ID | Case | Expected | Observed | Result |
| --- | --- | --- | --- | --- |
| T1 | Free slot · Nov 25 at 12:00 · 60 min | Available | Available | PASS |
| T2 | Overlap · Nov 25 at 09:30 · 60 min | Unavailable | Unavailable | PASS |
| T3 | Room blocked · Nov 25 at 12:30 · 60 min | Unavailable | Unavailable | PASS |
| T4 | Zero duration · Nov 25 at 12:00 | Duration must be at least 1 minute. You entered 0 minutes. | Duration must be at least 1 minute. You entered 0 minutes. | PASS |
| T5 | 121 minutes · Nov 25 at 12:00 | Maximum duration is 120 minutes. You entered 121 minutes. | Maximum duration is 120 minutes. You entered 121 minutes. | PASS |
| T6 | Past start · Nov 24 at 09:00 | Validation error against fixed test clock | Validation error | PASS |
| T7 | Adjacent slot · Nov 25 at 10:00 · 60 min | Available | Available | PASS |
| T9 | Maximum valid duration · Nov 25 at 12:00 · 120 min | Available | Available | PASS |
| T8 | Booking data after all checks | Unchanged | Unchanged | PASS |

Before: a generic duration-range validation message.  
After: the message names the 120-minute limit and echoes the submitted 121-minute value.
