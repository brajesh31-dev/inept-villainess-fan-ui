# Use Festival Print Program

Open [the source demo](index.html) from fresh state; use invented nonprivate records.

1. press `#duplex` with `Space` → `#sheets` text `90 sheets`.
2. fill `#pages` with `0` → `#sheets` text `Check quantities`.
3. fill `#pages` with `5` → `#sheets` text `75 sheets`.

Native pages 1–40, copies 1–200 must be integers. Duplex computes ceiling pages/2 per copy, otherwise pages. Invalid quantity sets Check quantities but leaves previous detail unchanged; blank coerces zero and fails. No print file/export, actual printing order or manufacturing guidance.

No actual service booking, correspondence or external actions. [Testing](TESTING.md)
