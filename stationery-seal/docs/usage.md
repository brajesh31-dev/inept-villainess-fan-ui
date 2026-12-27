# Stationery Seal: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Replace initials ab, summary CIRCLE · AB. Choose Diamond: one polygon and zero circles. Choose Square: one rect and zero polygons. Clear initials: shape remains, summary ends after separator. Neutral letters only, no official identity or symbol.

## Exact native interaction walkthrough

1. Fill `#initials` to `ab`. Expect `#summary` text = `CIRCLE · AB`; `#seal text` text = `AB`.
2. Select `#shape` to `Diamond`. Expect `#summary` text = `DIAMOND · AB`; `#seal polygon` count = `1`.
3. Select `#shape` to `Square`. Expect `#summary` text = `SQUARE · AB`; `#seal rect` count = `1`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Native maxlength3 applies to editing; uppercase conversion can expand Unicode unexpectedly. No trim or nonempty check. Shape selection is fixed options; preview literal initials not actual signing. No file output, authentication or credential service.

This is a fictional independent ornamental stationery and craft model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
