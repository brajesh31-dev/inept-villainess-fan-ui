# Motif Catalog: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Choose Flower: Lotus and Peony visible,2 MOTIFS. Choose Code, Peony A01 appears before Lotus D04. Change theme to Geometry for a single Diamond card. Return All retains Code sort and four cards.

## Exact native interaction walkthrough

1. Select `#theme` to `Flower`. Expect `#summary` text = `2 MOTIFS`; `#catalog .card:first-child` text = `Lotus · Flower · D04`.
2. Select `#sort` to `Code`. Expect `#catalog .card:first-child` text = `Peony · Flower · A01`.
3. Select `#theme` to `Geometry`. Expect `#summary` text = `1 MOTIFS`; `#catalog .card` text = `Diamond · Geometry · B03`.
4. Select `#theme` to `All`. Expect `#summary` text = `4 MOTIFS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Theme classification is exact, case-sensitive fixed native value; sorting operates selected subset, not mutating original list. No free-text search, edit, real pattern guide or lookup. Code order lexicographic for displayed toy codes. No download.

This is a fictional independent ornamental stationery and craft model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
