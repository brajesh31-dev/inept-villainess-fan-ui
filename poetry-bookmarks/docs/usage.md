# Poetry Bookmarks: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Enter title Paper note, page40; Add one bookmark. Set page5 and Add another. Two rows with page5 first. Remove first row; page40 remains. Set page0 and Add, no count increase. Reload empty.

## Exact native interaction walkthrough

1. Fill `#title` to `Paper note`. Expect `#summary` text = `0 BOOKMARKS`.
2. Fill `#page` to `40`. Expect `#summary` text = `0 BOOKMARKS`.
3. Click `#add`. Expect `#summary` text = `1 BOOKMARKS`.
4. Fill `#page` to `5`. Expect `#summary` text = `1 BOOKMARKS`.
5. Click `#add`. Expect `#bookmarks .card:first-child strong` text = `Paper note · p. 5`; `#summary` text = `2 BOOKMARKS`.
6. Click `#bookmarks .card:first-child button`. Expect `#bookmarks .card strong` text = `Paper note · p. 40`; `#summary` text = `1 BOOKMARKS`.
7. Fill `#page` to `0`. Expect `#summary` text = `1 BOOKMARKS`.
8. Click `#add`. Expect `#summary` text = `1 BOOKMARKS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blank page coerces zero and is invalid. Invalid title/page silently ignored but draw still runs; input remains unchanged on Add. Sorting numeric and stable for equal pages. No storage or synchronization. Keep fictional labels only.

This is a fictional independent ornamental stationery and craft model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
