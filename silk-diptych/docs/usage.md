# Silk Diptych: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Choose trim Gold stripes, width12, Apply. Summary GOLD STRIPES · 12 PX. Undo restores LOTUS DOTS · 8 PX. Edit width without Apply then change side: width returns8. Fixture avoids clicking/copying named portrait content or generating images.

## Exact native interaction walkthrough

1. Select `#trim` to `Gold stripes`. Expect `#summary` text = `LOTUS DOTS · 8 PX`.
2. Fill `#width` to `12`. Expect `#summary` text = `LOTUS DOTS · 8 PX`.
3. Click `#apply`. Expect `#summary` text = `GOLD STRIPES · 12 PX`; `#undo` disabled = `False`.
4. Click `#undo`. Expect `#summary` text = `LOTUS DOTS · 8 PX`; `#width` value = `8`.
5. Fill `#width` to `14`. Expect `#summary` text = `LOTUS DOTS · 8 PX`.
6. Select `#side` to `1`. Expect `#width` value = `8`; `#summary` text = `LOTUS DOTS · 8 PX`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Both sides use same committed trim/padding/ink. Apply records history even if unchanged. Switching side redraws and may discard pending trim edits. Undo history restores design only and updates selected motif for current side. Native disabled guard prevents empty undo. Held due both CSS artwork URL and named runtime, no exported new image or actual textile process.

This is a fictional independent ornamental stationery and craft model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
