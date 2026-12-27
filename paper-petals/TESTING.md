# Testing Paper Petals

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repo root with the existing browser setup:

```sh
node --test paper-petals/tests/contract.test.cjs
TEST_ONLY=paper-petals node tools/test-components.cjs
```

New static contract validates exact source/art hashes, native IDs/types and fixture structure without browser.

1. fill `#count` with `12` → `#summary` text `12 PETALS`.
2. press `#alternate` with `Space` → `#summary` text `12 PETALS`.
3. fill `#length` with `30` → `#summary` text `12 PETALS`.

Native range and checkbox labels, text count independent colors.

These are source-derived fixture expectations, not actual hosted browser pass. No actual downloads/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
