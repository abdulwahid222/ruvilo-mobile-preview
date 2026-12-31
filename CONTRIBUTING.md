# Contributing to Ruvilo

Thank you for your interest in improving Ruvilo. Ruvilo is an early-stage, browser-based business billing and record-keeping prototype. Contributions should make it more reliable, understandable, accessible, and useful on mobile devices.

## Before you start

1. Read the project overview and limitations in [README.md](README.md).
2. Check the existing issues and pull requests before starting duplicate work.
3. For a substantial feature or change, open an issue first so the proposed behaviour can be discussed.
4. Do not include real customer, supplier, invoice, GSTIN, phone, address, payment, or other private business data in issues, screenshots, test cases, or commits. Use fictional sample data only.

## Development setup

Ruvilo is currently a static web app. There is no package manager or build step documented at this stage.

1. Fork the repository or create a feature branch.
2. Clone your working copy.
3. Open `index.html` in a modern browser, or serve the repository with a simple local static HTTP server when testing service-worker or installable-app behaviour.
4. Make a focused change and keep unrelated formatting or refactoring out of the same pull request.

## Testing checklist

Before opening a pull request, test the affected flow in a desktop browser and, where practical, a phone-sized viewport.

- Confirm the app loads without obvious console errors.
- Check that the changed screen remains usable on a narrow mobile display.
- Use fictional sample records; do not test with live customer or financial data.
- If changing bills, totals, tax calculations, payments, reports, or exports, verify both the normal case and relevant empty, invalid, and boundary cases.
- If changing backup or restore, verify that export works and that restore confirmation and the safety-copy behaviour remain intact.
- If changing offline or install behaviour, test the service worker and update flow over HTTPS or a local server.
- Update the README when user-visible behaviour or known limitations change.

There is not yet an automated test suite. Please state exactly what you tested in your pull request rather than claiming tests that were not run.

## Pull request guidelines

A useful pull request should:

- Explain the problem and why the change is needed.
- Describe the user-visible behaviour before and after the change.
- List the files or areas changed.
- Include the manual testing steps and results.
- Include screenshots only when they help explain a visual change, and ensure they contain fictional data.
- Be focused, readable, and respectful of existing users' saved browser data.

## Important project boundaries

Ruvilo is currently a prototype, not production accounting, tax-filing, or GST-compliance software. Do not describe it as compliant or production-ready unless that has been independently verified and the README has been updated.

The current hosted preview stores records locally in each browser. Do not add analytics, remote transmission of business data, authentication, cloud sync, or third-party data sharing without an explicit design discussion and clear user-facing privacy documentation.

## Questions and support

For bugs, feature ideas, or questions, open a GitHub issue with a clear title and a reproducible description. Use fictional data and remove personal or commercially sensitive information.
