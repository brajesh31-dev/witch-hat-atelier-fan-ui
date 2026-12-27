# Atelier Note: native DOM API

[Source](index.html) · [Runtime](atelier-note.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#recipient` | input; maxlength=45 | input: update literal recipient |
| `#body` | textarea; maxlength=200 | input: mirror raw body |
| `#sender` | input; maxlength=45 | input: update literal sender |
| `#save` | button; no declared attributes | click: existing local export; not executed |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#to` (h2)
- `#message` (p)
- `#from` (p)
- `#status` (p) role=status

Local text preview copies raw recipient/body/sender through textContent; Dear and From prefixes are unconditional. Existing export serializes preview lines joined by newline into text/plain local Blob; new fixture never clicks it. Host default names are illustrated fictional presets, not runtime requirements. No actual sending or records.

No trimming or automatic validation, blank names still prefixes. Independent host should supply its own neutral default data; source HTML excluded from artifact. No actual download, personal records or messages.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
