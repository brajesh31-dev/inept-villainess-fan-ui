# Plum Gold Palette: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set split25: 25% / 75%. Set split0: second fills swatch; split100: first fills. Set first same hex as second, two hex values equal. This is digital swatch only.

## Exact native interaction walkthrough

1. Fill `#split` to `25`. Expect `#ratio` text = `25% / 75%`.
2. Fill `#split` to `0`. Expect `#ratio` text = `0% / 100%`.
3. Fill `#split` to `100`. Expect `#ratio` text = `100% / 0%`.
4. Fill `#a` to `#c6a15c`. Expect `#summary` text = `#C6A15C · #C6A15C`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Gradient stops meeting at same percentage form hard division, not blended transition. At endpoints zero-area region may visually disappear, summary still reports both selected colors. CSS preview, no physical dye or export.

This is a fictional independent ornamental stationery and craft model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
