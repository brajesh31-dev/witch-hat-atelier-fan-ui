# Atelier Note: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set recipient Sample A, sender Sample B and body Paper note; verify literal text. Blank body leaves empty preview text, prefixes stay. No actual download or message.

## Exact native interaction walkthrough

1. Fill `#recipient` to `Sample A`. Expect `#to` text = `Dear Sample A,`.
2. Fill `#sender` to `Sample B`. Expect `#from` text = `From Sample B`.
3. Fill `#body` to `Paper note`. Expect `#message` text = `Paper note`.
4. Fill `#body` to ``. Expect `#message` text = ``.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

No trimming or automatic validation, blank names still prefixes. Independent host should supply its own neutral default data; source HTML excluded from artifact. No actual download, personal records or messages.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
