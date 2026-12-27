# Troubleshooting Folio Chapters

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](folio-chapters.js) and load order. |
| Programmatic value unchanged | Dispatch actual native event, not just property assignment. |
| State unexpected | Initial Silk/Poetry/Letters, active index zero. Add trims nonempty title, case-sensitive uniqueness, appends and selects. Remove deletes active entry; index clamped to remaining range; empty shows No chapters/disabled remove. No undo or manuscript storage. |
| Reload lost state | Expected local source behavior. |
| Missing source art | Existing authorized illustrated assets excluded from strict archive. |

Report revision, browser, width, exact native steps and observed/expected text using invented sample inputs only. [Testing](TESTING.md)
