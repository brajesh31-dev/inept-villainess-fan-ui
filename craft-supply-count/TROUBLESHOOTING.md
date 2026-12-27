# Troubleshooting Craft Supply Count

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](craft-supply-count.js) and load order. |
| Programmatic value unchanged | Dispatch actual native event, not just property assignment. |
| State unexpected | Native kits, paper per kit and ribbon per kit multiplied into two model counts, summary total n×(p+r). Every input redraws two cards. No purchases, craft safety, stock management or actual inventory. |
| Reload lost state | Expected local source behavior. |
| Missing source art | Existing authorized illustrated assets excluded from strict archive. |

Report revision, browser, width, exact native steps and observed/expected text using invented sample inputs only. [Testing](TESTING.md)
