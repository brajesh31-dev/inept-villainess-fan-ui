# Troubleshooting Flower Tile Puzzle

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](flower-tile-puzzle.js) and load order. |
| Programmatic value unchanged | Dispatch actual native event, not just property assignment. |
| State unexpected | Four numbered tiles start 2,1,4,3. First click selects position, second swaps with selected; same tile twice clears selection by no-op swap. Check compares full ordering; prior result remains stale after swaps until Check again. Reset restores start and clears result. |
| Reload lost state | Expected local source behavior. |
| Missing source art | Existing authorized illustrated assets excluded from strict archive. |

Report revision, browser, width, exact native steps and observed/expected text using invented sample inputs only. [Testing](TESTING.md)
