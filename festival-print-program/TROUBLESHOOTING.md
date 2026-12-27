# Troubleshooting Festival Print Program

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](festival-print-program.js) and load order. |
| Programmatic value unchanged | Dispatch actual native event, not just property assignment. |
| State unexpected | Native pages 1–40, copies 1–200 must be integers. Duplex computes ceiling pages/2 per copy, otherwise pages. Invalid quantity sets Check quantities but leaves previous detail unchanged; blank coerces zero and fails. No print file/export, actual printing order or manufacturing guidance. |
| Reload lost state | Expected local source behavior. |
| Missing source art | Existing authorized illustrated assets excluded from strict archive. |

Report revision, browser, width, exact native steps and observed/expected text using invented sample inputs only. [Testing](TESTING.md)
