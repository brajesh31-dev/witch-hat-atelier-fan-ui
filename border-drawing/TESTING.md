# Testing Border Drawing

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repo root with the existing browser setup:

```sh
node --test border-drawing/tests/contract.test.cjs
TEST_ONLY=border-drawing node tools/test-components.cjs
```

New static contract validates exact source/art hashes, native IDs/types and fixture structure without browser.

1. fill `#count` with `3` → `#summary` text `8 MOTIFS`.
2. select `#motif` with `◆` → `#summary` text `8 MOTIFS`.
3. fill `#count` with `10` → `#summary` text `36 MOTIFS`.

Native labels and textual count independent SVG motif/color.

These are source-derived fixture expectations, not actual hosted browser pass. No actual downloads/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
