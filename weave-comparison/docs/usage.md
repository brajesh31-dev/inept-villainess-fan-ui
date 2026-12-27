# Weave Comparison: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set A24, summary24 PX / 18 PX. Set B24,24 PX / 24 PX; motif designs still differ because only tile sizes match. Set A6,6 PX / 24 PX. Reload defaults.

## Exact native interaction walkthrough

1. Fill `#a` to `24`. Expect `#summary` text = `24 PX / 18 PX`.
2. Fill `#b` to `24`. Expect `#summary` text = `24 PX / 24 PX`.
3. Fill `#a` to `6`. Expect `#summary` text = `6 PX / 24 PX`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

CSS background size differs from physical weave count; different pattern definitions remain unchanged, so equal sizes do not equal motif appearance. Runtime modifies only size, not color or repetition algorithm. No fabrication, instructions or actual samples.

This is a fictional independent ornamental stationery and craft model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
