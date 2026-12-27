# State and data: Design Stamps

Four fixed named illustrated stamp IDs, initial first plate slot occupied and second stamp selected. Place same slot no-op. Existing selected stamp moves by swapping target occupant back to its old slot; new selected stamp replaces target and displaced stamp no longer placed. Accepted moves and Clear snapshot array; Undo restores slot map only, not selected palette. Held named runtime and CSS fixed WebP. No real people or craft instructions.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#palette` | `HTMLDivElement` |  |
| `#page` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

State ephemeral source closure/native input/DOM, no real records, external communication, instruments or persistent service. Shared helper definition is not wired export. Reload resets. [Exact contract](contracts/component.json) · [Native map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
