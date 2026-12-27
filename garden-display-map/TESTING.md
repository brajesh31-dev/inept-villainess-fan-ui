# Testing Garden Display Map

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifying source image decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test garden-display-map/tests/contract.test.cjs
TEST_ONLY=garden-display-map node tools/test-components.cjs
```

The new static contract checks exact source/art hashes, native selector map and fixture structure without opening browser.

1. named `Area 1 Empty` → `#summary` text `1/6 DISPLAYED`.
2. named `Area 2 Empty` → `#summary` text `1/6 DISPLAYED`.
3. select `#display` with `Silk` → `#summary` text `1/6 DISPLAYED`.
4. named `Area 2 Poetry` → `#summary` text `1/6 DISPLAYED`.
5. click `#clear` → `#summary` text `0/6 DISPLAYED`.

Generated Area buttons include index/current label and restore focus on placement. Native selection means no drag gesture.

New fixture expectations are source-derived, not new hosted evidence. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
