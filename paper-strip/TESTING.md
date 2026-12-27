# Testing Paper Strip

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repo root with the existing browser setup:

```sh
node --test paper-strip/tests/contract.test.cjs
TEST_ONLY=paper-strip node tools/test-components.cjs
```

New static contract validates exact source/art hashes, native IDs/types and fixture structure without browser.

1. fill `#length` with `20` → `#result` text `1 strips · 8 left`.
2. fill `#strip` with `30` → `#result` text `0 strips · 20 left`.
3. fill `#length` with `60` → `#result` text `2 strips · 0 left`.

Native ranges and explicit count/remainder text, no need to infer widths.

These are source-derived fixture expectations, not actual hosted browser pass. No actual downloads/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
