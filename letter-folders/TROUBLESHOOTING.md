# Troubleshooting Letter Folders

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](letter-folders.js) and load order. |
| Programmatic value unchanged | Dispatch actual native event, not just property assignment. |
| State unexpected | Add trimmed nonempty title and selected folder appends object; duplicates permitted, input retained. View filters by folder or All, count is visible matching rows only. Remove deletes matching object identity, not all duplicate names; changing view never removes hidden records. No mail sending or real correspondence. |
| Reload lost state | Expected local source behavior. |
| Missing source art | Existing authorized illustrated assets excluded from strict archive. |

Report revision, browser, width, exact native steps and observed/expected text using invented sample inputs only. [Testing](TESTING.md)
