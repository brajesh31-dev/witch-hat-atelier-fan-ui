# Shape Turn: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Click third triangle at270° once becomes0° and count1; click again90° count0. Restore third270° and count0. No actual geometry measurement.

## Exact native interaction walkthrough

1. Click `#shapes button:nth-child(3)`. Expect `#summary` text = `1/6 ALIGNED`; `#shapes button:nth-child(3)` attribute = `Shape 3 rotated 0 degrees`.
2. Click `#shapes button:nth-child(3)`. Expect `#summary` text = `0/6 ALIGNED`; `#shapes button:nth-child(3)` attribute = `Shape 3 rotated 90 degrees`.
3. Click `#reset`. Expect `#shapes button:nth-child(3)` attribute = `Shape 3 rotated 270 degrees`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Wrap modulo4, no terminal solved state or undo. Angle in CSS preview degrees only, no real alignment or engineering.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
