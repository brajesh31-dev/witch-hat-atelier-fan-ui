# Project Stages: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Click first Sketch project then first Ink project, finished count2. Undo returns1, restore fixed state and disabled Undo. No actual scheduling or workflow assignment.

## Exact native interaction walkthrough

1. Click `#board .column:first-child button:first-of-type`. Expect `#summary` text = `1/4 FINISHED`.
2. Click `#board .column:nth-child(2) button:first-of-type`. Expect `#summary` text = `2/4 FINISHED`.
3. Click `#undo`. Expect `#summary` text = `1/4 FINISHED`.
4. Click `#reset`. Expect `#summary` text = `1/4 FINISHED`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Native disabled guard is required; no independent callback validation beyond stage rendering. Undo snapshots stages, not new project creation. Restore baseline has one finished project, not zero. No actual production.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
