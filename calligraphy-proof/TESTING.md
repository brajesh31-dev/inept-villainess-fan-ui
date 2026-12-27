# Testing Calligraphy Proof

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifying source image decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test calligraphy-proof/tests/contract.test.cjs
TEST_ONLY=calligraphy-proof node tools/test-components.cjs
```

The new static contract checks exact source/art hashes, native selector map and fixture structure without opening browser.

1. fill `#size` with `32` → `#summary` text `32 PX · 1.7 LINE`.
2. fill `#line` with `20` → `#summary` text `32 PX · 2.0 LINE`.
3. fill `#text` with `Sample paper` → `#proof` text `Sample paper`.

Labelled textarea and ranges; visible numeric summary; text and layout are independent of decoration.

New fixture expectations are source-derived, not new hosted evidence. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
