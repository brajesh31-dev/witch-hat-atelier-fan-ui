# Testing Flower Repeat

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repo root with the existing browser setup:

```sh
node --test flower-repeat/tests/contract.test.cjs
TEST_ONLY=flower-repeat node tools/test-components.cjs
```

New static contract validates exact source/art hashes, native IDs/types and fixture structure without browser.

1. fill `#rows` with `6` → `#summary` text `24 FLOWERS`.
2. select `#color` with `#bb503d` → `#summary` text `24 FLOWERS`.
3. fill `#cols` with `2` → `#summary` text `12 FLOWERS`.

Native labels and numeric text count independent glyph/ink.

These are source-derived fixture expectations, not actual hosted browser pass. No actual downloads/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
