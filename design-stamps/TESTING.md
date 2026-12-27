# Testing Design Stamps

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From repo root with the existing browser setup:

```sh
node --test design-stamps/tests/contract.test.cjs
TEST_ONLY=design-stamps node tools/test-components.cjs
```

New static contract validates exact source/art hashes, native IDs/types and fixture structure without browser.

1. click `#page button:nth-child(2)` → `#summary` text `2/4 PLACED`.
2. click `#page button:first-child` → `#summary` text `2/4 PLACED`.
3. click `#clear` → `#summary` text `0/4 PLACED`.
4. click `#undo` → `#summary` text `2/4 PLACED`.

Generated palette buttons expose aria-pressed and selection/placement restores focus; positional fixture avoids fixed names.

These are source-derived fixture expectations, not actual hosted browser pass. No actual downloads/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
