# State and data: Paper Strip

Native virtual sheet and strip lengths derive floor division and remainder. One span per full strip plus optional leftover, width ratios illustrative. If strip longer than sheet, zero strips and sheet remainder; exact division no leftover span. No real physical cutting/material/engineering instructions.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#strips` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |

State ephemeral source closure/native input/DOM, no real records, external communication, instruments or persistent service. Shared helper definition is not wired export. Reload resets. [Exact contract](contracts/component.json) · [Native map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
