# Use Flower Tile Puzzle

Open [the source demo](index.html) from fresh state; use invented nonprivate records.

1. click `#check` → `#summary` text `TRY AGAIN`.
2. named `Position 1 tile 2` → `#summary` text `TRY AGAIN`.
3. named `Position 2 tile 1` → `#summary` text `TRY AGAIN`.
4. named `Position 3 tile 4` → `#summary` text `TRY AGAIN`.
5. named `Position 4 tile 3` → `#summary` text `TRY AGAIN`.
6. click `#check` → `#summary` text `SOLVED`.

Four numbered tiles start 2,1,4,3. First click selects position, second swaps with selected; same tile twice clears selection by no-op swap. Check compares full ordering; prior result remains stale after swaps until Check again. Reset restores start and clears result.

No actual service booking, correspondence or external actions. [Testing](TESTING.md)
