# Testing Compass Art

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repo root with the existing browser setup:

```sh
node --test compass-art/tests/contract.test.cjs
TEST_ONLY=compass-art node tools/test-components.cjs
```

New static contract validates exact source/art hashes, native IDs/types and fixture structure without browser.

1. fill `#circles` with `6` → `#summary` text `6 CIRCLES / 8 LINES`.
2. fill `#lines` with `12` → `#summary` text `6 CIRCLES / 12 LINES`.
3. fill `#rotate` with `90` → `#summary` text `6 CIRCLES / 12 LINES`.

Labelled sliders and text count; decoration not measurement source.

These are source-derived fixture expectations, not actual hosted browser pass. No actual downloads/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
