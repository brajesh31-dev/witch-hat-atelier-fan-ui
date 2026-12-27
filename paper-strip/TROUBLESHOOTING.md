# Troubleshooting Paper Strip

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](paper-strip.js) and load order. |
| Programmatic value no effect | Dispatch actual native event, not only assignment. |
| Model state unexpected | Native virtual sheet and strip lengths derive floor division and remainder. One span per full strip plus optional leftover, width ratios illustrative. If strip longer than sheet, zero strips and sheet remainder; exact division no leftover span. No real physical cutting/material/engineering instructions. |
| Reload lost state | Expected ephemeral source. |
| Missing art | Authorized source illustration distinct from strict package. |

Report revision, browser, viewport, native action and observed/expected text with benign fictional values only. [Testing](TESTING.md)
