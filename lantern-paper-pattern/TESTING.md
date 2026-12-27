# Testing Lantern Paper Pattern

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifying source image decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test lantern-paper-pattern/tests/contract.test.cjs
TEST_ONLY=lantern-paper-pattern node tools/test-components.cjs
```

The new static contract checks exact source/art hashes, native selector map and fixture structure without opening browser.

1. fill `#count` with `10` → `#summary` text `10 MOTIFS`.
2. select `#palette` with `Plum and cream` → `#summary` text `10 MOTIFS`.
3. fill `#count` with `2` → `#summary` text `2 MOTIFS`.

Native count/palette labels, each span gets descriptive aria-label and total is textual.

New fixture expectations are source-derived, not new hosted evidence. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
