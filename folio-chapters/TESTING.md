# Testing Folio Chapters

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifying source image decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test folio-chapters/tests/contract.test.cjs
TEST_ONLY=folio-chapters node tools/test-components.cjs
```

The new static contract checks exact source/art hashes, native selector map and fixture structure without opening browser.

1. click `#add` → `#active` text `Lotus garden`.
2. click `#add` → `#summary` text `4 CHAPTERS`.
3. click `#remove` → `#active` text `Letters`.
4. named `Poetry` → `#active` text `Poetry`.

Generated buttons expose aria-pressed and restore focus on selection. These are pressed buttons, not ARIA tablist with arrow navigation.

New fixture expectations are source-derived, not new hosted evidence. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
