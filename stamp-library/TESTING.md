# Testing Stamp Library

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repo root with the existing browser setup:

```sh
node --test stamp-library/tests/contract.test.cjs
TEST_ONLY=stamp-library node tools/test-components.cjs
```

New static contract validates exact source/art hashes, native IDs/types and fixture structure without browser.

1. fill `#query` with `r` → `#summary` text `4 DESIGNS`.
2. select `#sort` with `count` → `#stamps .card:first-child` text `❧ Ribbon · 2 shapes`.
3. fill `#query` with `5` → `#summary` text `0 DESIGNS`.

Native search/sort labels and text cards, symbols supplemental.

These are source-derived fixture expectations, not actual hosted browser pass. No actual downloads/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
