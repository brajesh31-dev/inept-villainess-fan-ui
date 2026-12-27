# Testing Flower Symmetry

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifying source image decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test flower-symmetry/tests/contract.test.cjs
TEST_ONLY=flower-symmetry node tools/test-components.cjs
```

The new static contract checks exact source/art hashes, native selector map and fixture structure without opening browser.

1. named `Cell 1 blank` → `#summary` text `2 STAMPS`.
2. click `#undo` → `#summary` text `0 STAMPS`.
3. press `#mirror` with `Space` → `#summary` text `0 STAMPS`.
4. named `Cell 1 blank` → `#summary` text `1 STAMPS`.

Generated buttons expose one-based cell and ink, redraw restores clicked cell focus. Undo disabled empty.

New fixture expectations are source-derived, not new hosted evidence. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
