# Atelier Note: actual DOM state and data contract

[Implementation](../atelier-note.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#recipient` | input; maxlength=45 | input: update literal recipient |
| `#body` | textarea; maxlength=200 | input: mirror raw body |
| `#sender` | input; maxlength=45 | input: update literal sender |
| `#save` | button; no declared attributes | click: existing local export; not executed |

No native select options.

## Declared outputs

- `#summary` (span)
- `#to` (h2)
- `#message` (p)
- `#from` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Local text preview copies raw recipient/body/sender through textContent; Dear and From prefixes are unconditional. Existing export serializes preview lines joined by newline into text/plain local Blob; new fixture never clicks it. Host default names are illustrated fictional presets, not runtime requirements. No actual sending or records.

## Edge behavior

No trimming or automatic validation, blank names still prefixes. Independent host should supply its own neutral default data; source HTML excluded from artifact. No actual download, personal records or messages.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
