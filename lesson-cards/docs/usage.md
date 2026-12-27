# Lesson Cards: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Complete first item; move second up and observe first completed object now second; reopen it, summary zero. Restore fixed order. No actual course or evaluation.

## Exact native interaction walkthrough

1. Click `#lessons .card:first-child button:last-child`. Expect `#summary` text = `1/4 COMPLETE`.
2. Click `#lessons .card:nth-child(2) button:first-of-type`. Expect `#summary` text = `1/4 COMPLETE`; `#lessons .card:nth-child(2) button:last-child` text = `Reopen Ink palette`.
3. Click `#lessons .card:nth-child(2) button:last-child`. Expect `#summary` text = `0/4 COMPLETE`.
4. Click `#reset`. Expect `#lessons .card:first-child h3` text = `1. Ink palette`; `#summary` text = `0/4 COMPLETE`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Completion is not derived from position. Reopen changes existing object boolean; moves do not reset it. Restore clears all. No actual study records or external service.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
