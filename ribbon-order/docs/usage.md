# Ribbon Order: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Add default Gold; choose Lotus and Add. Move up row2 gives Lotus then Gold. Undo restores Gold then Lotus. Undo again removes most recent Add, leaving Gold. No actual craft sequence.

## Exact native interaction walkthrough

1. Click `#add`. Expect `#summary` text = `1 RIBBONS`; `#ribbons .row:first-child button` disabled = `True`.
2. Select `#ribbon` to `Lotus`. Expect `#summary` text = `1 RIBBONS`.
3. Click `#add`. Expect `#summary` text = `2 RIBBONS`.
4. Click `#ribbons .row:nth-child(2) button`. Expect `#ribbons .row:first-child strong` text = `Lotus`.
5. Click `#undo`. Expect `#ribbons .row:first-child strong` text = `Gold`.
6. Click `#undo`. Expect `#summary` text = `1 RIBBONS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Selecting ribbon alone does not append. Repeated labels allowed. Native disabled is boundary for Move up at first row and empty Undo; handler assumes enabled activation, do not bypass. History includes all edits only not active selection. No export or physical instruction.

This is a fictional independent ornamental stationery and craft model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
