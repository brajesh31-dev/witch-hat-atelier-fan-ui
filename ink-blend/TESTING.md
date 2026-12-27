# Testing Ink Blend

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repo root with the existing browser setup:

```sh
node --test ink-blend/tests/contract.test.cjs
TEST_ONLY=ink-blend node tools/test-components.cjs
```

New static contract validates exact source/art hashes, native IDs/types and fixture structure without browser.

1. fill `#first` with `#000000` → `#summary` text `50 / 50 %`.
2. fill `#second` with `#ffffff` → `#hex` text `#808080`.
3. fill `#ratio` with `0` → `#hex` text `#000000`.
4. fill `#ratio` with `100` → `#hex` text `#ffffff`.

Native color inputs and labeled readonly HEX allow reading or manual selection; text hex and percentages supplement visual swatch.

These are source-derived fixture expectations, not actual hosted browser pass. No actual downloads/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
