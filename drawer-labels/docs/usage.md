# Drawer Labels: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Assign default Brushes first slot, second same rejects; select Quills and assign second. Click first clears it, count1. Clear resets all and keeps selection.

## Exact native interaction walkthrough

1. Click `#drawers button:first-child`. Expect `#summary` text = `1/6 USED`.
2. Click `#drawers button:nth-child(2)`. Expect `#summary` text = `1/6 USED`; `#status` text = `Tool already stored`.
3. Select `#tool` to `Quills`. Expect `#summary` text = `1/6 USED`.
4. Click `#drawers button:nth-child(2)`. Expect `#summary` text = `2/6 USED`.
5. Click `#drawers button:first-child`. Expect `#summary` text = `1/6 USED`.
6. Click `#reset`. Expect `#summary` text = `0/6 USED`; `#tool` value = `Quills`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Duplicate tool rejects without changing state, writes stale status; occupied slots always clear rather than replace. Four unique options limit used slots to four despite six capacity. No actual materials or tools.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
