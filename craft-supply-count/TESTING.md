# Testing Craft Supply Count

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifying source image decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test craft-supply-count/tests/contract.test.cjs
TEST_ONLY=craft-supply-count node tools/test-components.cjs
```

The new static contract checks exact source/art hashes, native selector map and fixture structure without opening browser.

1. fill `#kits` with `5` → `#summary` text `25 ITEMS`.
2. fill `#paper` with `4` → `#summary` text `30 ITEMS`.
3. fill `#ribbon` with `1` → `#summary` text `25 ITEMS`.

Labelled native ranges and explicit paper/ribbon count text.

New fixture expectations are source-derived, not new hosted evidence. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
