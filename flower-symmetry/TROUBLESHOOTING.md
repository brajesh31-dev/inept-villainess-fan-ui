# Troubleshooting Flower Symmetry

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](flower-symmetry.js) and load order. |
| Programmatic value unchanged | Dispatch actual native event, not just property assignment. |
| State unexpected | Sixteen cells with selected ink. Each stamp snapshots grid, sets selected cell and horizontal mirror partner if enabled. Stamping same ink still snapshots; mirror toggle applies only future stamps, not existing grid. Undo restores previous snapshot; no erase tool or export. Pure decorative puzzle. |
| Reload lost state | Expected local source behavior. |
| Missing source art | Existing authorized illustrated assets excluded from strict archive. |

Report revision, browser, width, exact native steps and observed/expected text using invented sample inputs only. [Testing](TESTING.md)
