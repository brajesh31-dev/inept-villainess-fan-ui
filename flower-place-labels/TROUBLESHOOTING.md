# Troubleshooting Flower Place Labels

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](flower-place-labels.js) and load order. |
| Programmatic value unchanged | Dispatch actual native event, not just property assignment. |
| State unexpected | Trim nonempty title, reject duplicates case-insensitively. Add stores title/shade, appends card, sets Label added. Remove splices current index and redraws; removal does not clear previous status. No print file, actual event guests or invitations. |
| Reload lost state | Expected local source behavior. |
| Missing source art | Existing authorized illustrated assets excluded from strict archive. |

Report revision, browser, width, exact native steps and observed/expected text using invented sample inputs only. [Testing](TESTING.md)
