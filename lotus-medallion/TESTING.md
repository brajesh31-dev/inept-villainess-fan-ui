# Testing Lotus Medallion

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifying source image decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test lotus-medallion/tests/contract.test.cjs
TEST_ONLY=lotus-medallion node tools/test-components.cjs
```

The new static contract checks exact source/art hashes, native selector map and fixture structure without opening browser.

1. fill `#count` with `12` → `#summary` text `12 PETALS`.
2. fill `#ink` with `#123456` → `#summary` text `12 PETALS`.
3. fill `#count` with `4` → `#summary` text `4 PETALS`.

Native range/color controls, text count; decorative SVG label supplemental.

New fixture expectations are source-derived, not new hosted evidence. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
