# Silk Proportion: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default60 × 60.0 units. Select3:2 gives60 × 40.0, width75 gives75 × 50.0; ratio2:1 gives75 × 37.5. Reload defaults.

## Exact native interaction walkthrough

1. Select `#ratio` to `1.5`. Expect `#size` text = `60 × 40.0 units`.
2. Fill `#width` to `75`. Expect `#size` text = `75 × 50.0 units`.
3. Select `#ratio` to `2`. Expect `#size` text = `75 × 37.5 units`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Width is percent relative host, output numeric model units not absolute pixels or physical dimensions. CSS min-height30 and border may constrain visual proportions; reported numeric ratio is requested model only. No actual fabric measurement or export.

This is a fictional independent ornamental stationery and craft model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
