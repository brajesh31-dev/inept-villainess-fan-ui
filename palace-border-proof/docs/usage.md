# Palace Border Proof: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default4 PX · DOUBLE. Set width8 for8 PX · DOUBLE, select dashed for8 PX · DASHED. Choose a different neutral ink color; summary unchanged because style and width only. Reload restores defaults.

## Exact native interaction walkthrough

1. Fill `#width` to `8`. Expect `#summary` text = `8 PX · DOUBLE`.
2. Select `#style` to `dashed`. Expect `#summary` text = `8 PX · DASHED`.
3. Fill `#ink` to `#494b73`. Expect `#summary` text = `8 PX · DASHED`; `#ink` value = `#494b73`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Requested width is CSS pixels, not a physical measurement. Double border visual stroke splitting depends on browser rendering and small selected widths; summary reports selected value, not calculated stroke segments. No physical fabrication or export.

This is a fictional independent ornamental stationery and craft model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
