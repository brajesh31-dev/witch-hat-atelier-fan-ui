# Testing Star Rosette

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repo root with the existing browser setup:

```sh
node --test star-rosette/tests/contract.test.cjs
TEST_ONLY=star-rosette node tools/test-components.cjs
```

New static contract validates exact source/art hashes, native IDs/types and fixture structure without browser.

1. fill `#points` with `12` → `#summary` text `12 POINTS`.
2. fill `#inner` with `25` → `#summary` text `12 POINTS`.
3. fill `#points` with `4` → `#summary` text `4 POINTS`.

Native labels and text points independent ornament; SVG decorative.

These are source-derived fixture expectations, not actual hosted browser pass. No actual downloads/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
