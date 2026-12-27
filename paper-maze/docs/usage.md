# Paper Maze: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

At start Up ignored; Right accepted once; Down from there blocked. Restart returns zero. No actual navigation.

## Exact native interaction walkthrough

1. Click `#up`. Expect `#moves` text = `0 moves`.
2. Click `#right`. Expect `#moves` text = `1 moves`.
3. Click `#down`. Expect `#moves` text = `1 moves`.
4. Click `#reset`. Expect `#moves` text = `0 moves`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blocked or out-of-bounds attempt does not increment. Goal remains editable. Reset deterministic. No pathfinding, actual directions or location records.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
