# Troubleshooting Ink Blend

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](ink-blend.js) and load order. |
| Programmatic value no effect | Dispatch actual native event, not only assignment. |
| Model state unexpected | Native two RGB colors and ratio blend arithmetic channels rounded independently, ratio is second color fraction; summary shows complementary percentages. Calculated HEX readonly field mirrors output, no script clipboard action. No physical ink mixing, chemical recipe or actual export. |
| Reload lost state | Expected ephemeral source. |
| Missing art | Authorized source illustration distinct from strict package. |

Report revision, browser, viewport, native action and observed/expected text with benign fictional values only. [Testing](TESTING.md)
