# Testing Garden Gathering

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifying source image decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test garden-gathering/tests/contract.test.cjs
TEST_ONLY=garden-gathering node tools/test-components.cjs
```

The new static contract checks exact source/art hashes, native selector map and fixture structure without opening browser.

1. click `#add` → `#summary` text `1 ACTIVITIES`.
2. fill `#activity` with `Paper display` → `#summary` text `1 ACTIVITIES`.
3. fill `#time` with `14:00` → `#summary` text `1 ACTIVITIES`.
4. click `#add` → `#events .card:first-child strong` text `14:00 · Paper display`.
5. named `Remove Paper display` → `#summary` text `1 ACTIVITIES`.

Native time/text labels; named Remove can repeat, use card context; redraw may lose focus.

New fixture expectations are source-derived, not new hosted evidence. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
