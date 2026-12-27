# Testing Tapestry Grid

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repo root with the existing browser setup:

```sh
node --test tapestry-grid/tests/contract.test.cjs
TEST_ONLY=tapestry-grid node tools/test-components.cjs
```

New static contract validates exact source/art hashes, native IDs/types and fixture structure without browser.

1. named `Stitch 1` → `#counts` text `Rows: 1 / 0 / 0 / 0 / 0 · Columns: 1 / 0 / 0 / 0 / 0`.
2. named `Stitch 6` → `#counts` text `Rows: 1 / 1 / 0 / 0 / 0 · Columns: 2 / 0 / 0 / 0 / 0`.
3. named `Stitch 1` → `#summary` text `1 STITCHES`.
4. click `#reset` → `#summary` text `0 STITCHES`.

Generated Stitch buttons expose aria-pressed, recreated without explicit focus restoration. Row/column counts text and global total.

These are source-derived fixture expectations, not actual hosted browser pass. No actual downloads/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
