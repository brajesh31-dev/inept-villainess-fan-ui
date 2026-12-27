# Testing Flower Place Labels

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifying source image decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test flower-place-labels/tests/contract.test.cjs
TEST_ONLY=flower-place-labels node tools/test-components.cjs
```

The new static contract checks exact source/art hashes, native selector map and fixture structure without opening browser.

1. click `#add` → `#summary` text `1 LABELS`.
2. click `#add` → `#status` text `Choose a unique title`.
3. named `Remove Lotus table` → `#summary` text `0 LABELS`.

Native title/shade label, named Remove buttons, text shade alongside color. Recreated card may lose focus.

New fixture expectations are source-derived, not new hosted evidence. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
