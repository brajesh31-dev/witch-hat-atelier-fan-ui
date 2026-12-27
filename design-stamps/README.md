# Design Stamps

![Existing authorized source illustration](assets/design-stamps.webp)

Place four original illustrated apprentice design cards into a framed storybook page, move or swap cards and undo each composition change.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Four fixed named illustrated stamp IDs, initial first plate slot occupied and second stamp selected. Place same slot no-op. Existing selected stamp moves by swapping target occupant back to its old slot; new selected stamp replaces target and displaced stamp no longer placed. Accepted moves and Clear snapshot array; Undo restores slot map only, not selected palette. Held named runtime and CSS fixed WebP. No real people or craft instructions.

Four storybook placement slots and source-only portrait palette.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](design-stamps.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores state.

## Native selectors and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#palette` | `HTMLDivElement` |  |
| `#page` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#palette` | `HTMLDivElement` |  |
| `#page` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution and rights

Held source-only due fixed named franchise runtime and CSS WebP art sprite. No strict package coordinate; source/gallery preserved.

No new registry command. Use authorized illustrated source.

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate art. [LICENSE](LICENSE) · [repository README](../README.md). Fictional ornamental paper/ink models only.
