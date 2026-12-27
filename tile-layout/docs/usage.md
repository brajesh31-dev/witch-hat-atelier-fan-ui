# Tile Layout: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Paint first default flower, count1. Choose star and repaint first, count0. Undo restores flower and1 while star still chosen. Clear returns0 and disables Undo.

## Exact native interaction walkthrough

1. Click `#board button:first-child`. Expect `#summary` text = `1/6 CORRECT`.
2. Select `#tile` to `✦`. Expect `#summary` text = `1/6 CORRECT`.
3. Click `#board button:first-child`. Expect `#summary` text = `0/6 CORRECT`.
4. Click `#undo`. Expect `#summary` text = `1/6 CORRECT`; `#tile` value = `✦`.
5. Click `#reset`. Expect `#summary` text = `0/6 CORRECT`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Repeated same-value paint still adds history; selecting token alone does not paint. Undo restores snapshots, clear discards history. No actual design export.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
