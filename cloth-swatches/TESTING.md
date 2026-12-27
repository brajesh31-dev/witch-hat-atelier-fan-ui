# Testing Cloth Swatches

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repo root with the existing browser setup:

```sh
node --test cloth-swatches/tests/contract.test.cjs
TEST_ONLY=cloth-swatches node tools/test-components.cjs
```

New static contract validates exact source/art hashes, native IDs/types and fixture structure without browser.

1. fill `#width` with `20` → `#summary` text `20 PX STRIPES`.
2. select `#direction` with `45` → `#summary` text `20 PX STRIPES`.
3. select `#color` with `#bb503d` → `#summary` text `20 PX STRIPES`.

Native range/select labels and text width, check orientation option actual value.

These are source-derived fixture expectations, not actual hosted browser pass. No actual downloads/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
