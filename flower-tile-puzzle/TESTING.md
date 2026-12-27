# Testing Flower Tile Puzzle

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifying source image decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test flower-tile-puzzle/tests/contract.test.cjs
TEST_ONLY=flower-tile-puzzle node tools/test-components.cjs
```

The new static contract checks exact source/art hashes, native selector map and fixture structure without opening browser.

1. click `#check` → `#summary` text `TRY AGAIN`.
2. named `Position 1 tile 2` → `#summary` text `TRY AGAIN`.
3. named `Position 2 tile 1` → `#summary` text `TRY AGAIN`.
4. named `Position 3 tile 4` → `#summary` text `TRY AGAIN`.
5. named `Position 4 tile 3` → `#summary` text `TRY AGAIN`.
6. click `#check` → `#summary` text `SOLVED`.

Generated named position/tile buttons expose aria-pressed. Redraw no explicit focus restoration; Check output is independent of selection.

New fixture expectations are source-derived, not new hosted evidence. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
