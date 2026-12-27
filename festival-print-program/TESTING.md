# Testing Festival Print Program

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifying source image decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test festival-print-program/tests/contract.test.cjs
TEST_ONLY=festival-print-program node tools/test-components.cjs
```

The new static contract checks exact source/art hashes, native selector map and fixture structure without opening browser.

1. press `#duplex` with `Space` → `#sheets` text `90 sheets`.
2. fill `#pages` with `0` → `#sheets` text `Check quantities`.
3. fill `#pages` with `5` → `#sheets` text `75 sheets`.

Native numeric labels and duplex checkbox, read sheets validity before detail; no live-region assumption.

New fixture expectations are source-derived, not new hosted evidence. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
