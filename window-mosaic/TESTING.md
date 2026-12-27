# Testing Window Mosaic

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repo root with the existing browser setup:

```sh
node --test window-mosaic/tests/contract.test.cjs
TEST_ONLY=window-mosaic node tools/test-components.cjs
```

New static contract validates exact source/art hashes, native IDs/types and fixture structure without browser.

1. named `Pane 3` → `#summary` text `1 COLORED`.
2. named `Pane 1` → `#summary` text `3 COLORED`.
3. click `#clear` → `#summary` text `0 COLORED`.
4. click `#undo` → `#summary` text `3 COLORED`.
5. press `#mirror` with `Space` → `#summary` text `3 COLORED`.
6. named `Pane 2` → `#summary` text `4 COLORED`.

Generated Pane names index only, not current color; no explicit focus restore after redraw. Text painted count and Undo separate.

These are source-derived fixture expectations, not actual hosted browser pass. No actual downloads/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
