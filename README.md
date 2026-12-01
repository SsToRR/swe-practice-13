# Smart Campus Room Availability Checker

A static, client-side reference implementation of the fictional SE-101 availability checker. This repository continues the project from Software Engineering Practice 12 and applies the focused validation-feedback change for Practice 13.

## Run locally

The page uses an inline JavaScript module. Serve the repository over HTTP:

```sh
python3 -m http.server 8080
```

Open <http://localhost:8080> and select **Run all 9 acceptance tests**. No package installation is required.

## Change in this practice

Requests above 120 minutes remain invalid. The checker now states the 120-minute maximum and echoes the entered duration; for example, a 121-minute request returns: `Maximum duration is 120 minutes. You entered 121 minutes.` A regression case checks the exact message, and a separate case confirms that 120 minutes is still valid. Booking decisions and fictional booking data are unchanged.

## Views

- **Code-based** shows the form, read-only booking list, decision rules, and test runner.
- **Low-code simulation** presents the same workflow as configuration cards. It is not an application built in an external low-code platform.

Both views share the same client-side rule function. Tests use a fixed clock of 24 November 2026 at 10:00 so the past-start case is repeatable. The live form uses the browser's current time.

## Prototype limits

All booking data is fictional and fixed in memory. The page has no backend, account flow, external dependencies, network calls, persistence, or production reservation feature. Do not enter personal or real booking data.

Acceptance criteria and cases are listed in [`docs/acceptance-criteria.md`](docs/acceptance-criteria.md).
