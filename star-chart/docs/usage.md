# Star Chart: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default pair adds one line. Same pair ignored; reversed pair ignored. Select same start/end ignored; undo returns0. No actual directions or chart.

## Exact native interaction walkthrough

1. Click `#connect`. Expect `#summary` text = `1 CONNECTIONS`; `#chart line` count = `1`.
2. Click `#connect`. Expect `#summary` text = `1 CONNECTIONS`.
3. Select `#from` to `2`. Expect `#summary` text = `1 CONNECTIONS`.
4. Select `#to` to `1`. Expect `#summary` text = `1 CONNECTIONS`.
5. Click `#connect`. Expect `#summary` text = `1 CONNECTIONS`.
6. Select `#to` to `2`. Expect `#summary` text = `1 CONNECTIONS`.
7. Click `#connect`. Expect `#summary` text = `1 CONNECTIONS`.
8. Click `#undo`. Expect `#summary` text = `0 CONNECTIONS`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Options one-based; runtime subtracts1 and sorts pair. Duplicate/reverse and same-point ignored silently; no status. No real coordinates or positioning/targeting.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
