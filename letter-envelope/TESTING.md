# Testing Letter Envelope

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifying source image decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test letter-envelope/tests/contract.test.cjs
TEST_ONLY=letter-envelope node tools/test-components.cjs
```

The new static contract checks exact source/art hashes, native selector map and fixture structure without opening browser.

1. fill `#height` with `80` → `#summary` text `FLAP 80 UNITS`.
2. select `#shade` with `#f4e1d0` → `#summary` text `FLAP 80 UNITS`.
3. fill `#height` with `20` → `#summary` text `FLAP 20 UNITS`.

Native range/select and textual height; decorative SVG label.

New fixture expectations are source-derived, not new hosted evidence. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
