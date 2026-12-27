# Verse Order: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Check initial order: TRY AGAIN. Move second row up, then fourth up, Check CORRECT. Move second row up again and verdict remains CORRECT until Check, then TRY AGAIN. Reset clears verdict. Fixture uses row positions only, no reproduction of verse labels.

## Exact native interaction walkthrough

1. Click `#check`. Expect `#summary` text = `TRY AGAIN`.
2. Click `#verses .row:nth-child(2) button`. Expect `#summary` text = `TRY AGAIN`.
3. Click `#verses .row:nth-child(4) button`. Expect `#summary` text = `TRY AGAIN`.
4. Click `#check`. Expect `#summary` text = `CORRECT`.
5. Click `#verses .row:nth-child(2) button`. Expect `#summary` text = `CORRECT`.
6. Click `#check`. Expect `#summary` text = `TRY AGAIN`.
7. Click `#reset`. Expect `#summary` text = ``; `#verses .row:first-child button` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

No separate undo; manual adjacent movement or Reset. Raw callback assumes enabled row index, do not bypass disabled first row. Fixed text labels are a local ordering model, not music or evaluation of actual poetry. No export or external service.

This is a fictional independent ornamental stationery and craft model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
