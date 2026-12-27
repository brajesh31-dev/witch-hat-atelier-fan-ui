# Testing Ink Tray

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repo root with the existing browser setup:

```sh
node --test ink-tray/tests/contract.test.cjs
TEST_ONLY=ink-tray node tools/test-components.cjs
```

New static contract validates exact source/art hashes, native IDs/types and fixture structure without browser.

1. click `#add` → `#summary` text `1/8 SWATCHES`.
2. click `#add` → `#summary` text `2/8 SWATCHES`.
3. click `#remove` → `#summary` text `1/8 SWATCHES`.
4. click `#reset` → `#summary` text `0/8 SWATCHES`.

Native shade select/Add/Remove/Reset, text count, displayed shade names separate from color.

These are source-derived fixture expectations, not actual hosted browser pass. No actual downloads/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
