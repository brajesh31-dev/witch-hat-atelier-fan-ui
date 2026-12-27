# Flower Match: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Reveal first and sixth, one match. Reveal second and third, mismatch disables all. Hide keeps matched pair disabled; restart clears all.

## Exact native interaction walkthrough

1. Click `#matches button:first-child`. Expect `#hide` disabled = `False`.
2. Click `#matches button:nth-child(6)`. Expect `#summary` text = `1/4 MATCHED`.
3. Click `#matches button:nth-child(2)`. Expect `#hide` disabled = `False`.
4. Click `#matches button:nth-child(3)`. Expect `#matches button:disabled` count = `8`.
5. Click `#hide`. Expect `#matches button:disabled` count = `2`; `#summary` text = `1/4 MATCHED`.
6. Click `#reset`. Expect `#summary` text = `0/4 MATCHED`; `#hide` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

No timer, shuffle or score history; Hide only clears shown, matched remain disabled. Restart clears both arrays.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
