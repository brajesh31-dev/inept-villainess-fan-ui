# Troubleshooting Garden Display Map

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](garden-display-map.js) and load order. |
| Programmatic value unchanged | Dispatch actual native event, not just property assignment. |
| State unexpected | Six mock area slots initialized Empty. Clicking places selected display; duplicate display moved from old slot to chosen slot. Existing target display displaced, not relocated. Empty clears only selected area; Clear resets all. Fictional layout only, not real route or event setup. |
| Reload lost state | Expected local source behavior. |
| Missing source art | Existing authorized illustrated assets excluded from strict archive. |

Report revision, browser, width, exact native steps and observed/expected text using invented sample inputs only. [Testing](TESTING.md)
