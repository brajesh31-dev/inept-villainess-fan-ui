# Testing Letter Folders

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifying source image decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test letter-folders/tests/contract.test.cjs
TEST_ONLY=letter-folders node tools/test-components.cjs
```

The new static contract checks exact source/art hashes, native selector map and fixture structure without opening browser.

1. click `#add` → `#summary` text `1 LETTERS`.
2. select `#view` with `Poetry` → `#summary` text `0 LETTERS`.
3. select `#view` with `All` → `#summary` text `1 LETTERS`.
4. named `Remove Garden invitation` → `#summary` text `0 LETTERS`.

Native folder/view selects and named Remove buttons; duplicate names require row context, redraw may lose focus.

New fixture expectations are source-derived, not new hosted evidence. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
