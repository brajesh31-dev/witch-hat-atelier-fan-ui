# Supply Ledger: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Record neutral Paper item at12, remaining48. Record 49 rejects, 48 succeeds leaves0. Undo restores48. No actual finance or stock.

## Exact native interaction walkthrough

1. Fill `#item` to `Paper item`. Expect `#balance` text = `60 points remaining`.
2. Click `#add`. Expect `#balance` text = `48 points remaining`.
3. Fill `#points` to `49`. Expect `#balance` text = `48 points remaining`.
4. Click `#add`. Expect `#status` text = `Invalid item or insufficient points`; `#balance` text = `48 points remaining`.
5. Fill `#points` to `48`. Expect `#balance` text = `48 points remaining`.
6. Click `#add`. Expect `#balance` text = `0 points remaining`.
7. Click `#undo`. Expect `#balance` text = `48 points remaining`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blank numeric input becomes0 and rejects; no partial debit. Invalid status persists after subsequent success/undo. Fields remain unchanged. No actual finances, inventory or export.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
