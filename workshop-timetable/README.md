# Workshop Timetable

![Original fan-inspired decorative folio illustration](assets/workshop-timetable.webp)

Book fictional workshop spaces at fixed times, prevent duplicate reservations and remove sessions.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Local list of fictional text labels, desk categories and fixed time strings. Trim nonempty name; reject duplicate desk/time pair, independent of name. Store insertion order, display sorted copy by time; remove object identity. Summary count. No actual desk reservation, timetable service, communications or booking.

## Worked interaction

Set generic Paper sample and add default mock desk/time, repeat rejected. Choose alternate desk at same time and add permitted. Remove first displayed card. No actual booking.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](workshop-timetable.js), [stylesheet](workshop-timetable.css) and its source illustration path. This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/atelier-workshop-timetable@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/witch-hat-atelier-fan-ui/releases/download/workshop-timetable-v0.1.0/brajesh31-dev-atelier-workshop-timetable-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
