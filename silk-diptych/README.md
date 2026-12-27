# Silk Diptych

![Original fan-inspired decorative folio illustration](assets/silk-diptych.webp)

Compose a two-panel illustrated silk folio by selecting original Reirin and Keigetsu motif cards, then adjust decorative geometric trim, gold intensity and border width. Undo each applied design.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Two selected portrait indices and committed trim state (motif, padding width, ink), with snapshot history. Clicking motif commits selected side and redraws both leaves. Trim/width/ink fields only commit on Apply; any redraw restores these controls to committed values, discarding unapplied changes. Undo restores committed design snapshot, not selected side. Exact original CSS fixed WebP and original JS named franchise labels mean held from strict package.

## Worked interaction

Choose trim Gold stripes, width12, Apply. Summary GOLD STRIPES · 12 PX. Undo restores LOTUS DOTS · 8 PX. Edit width without Apply then change side: width returns8. Fixture avoids clicking/copying named portrait content or generating images.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](silk-diptych.js), [stylesheet](silk-diptych.css) and its source illustration path. This is a fictional independent ornamental stationery and craft model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/ineptvillainess-silk-diptych@0.1.0`. This component is held from the strict code-only v0.1.0 candidate because original JS contains named franchise characters and original CSS references a fixed WebP. Existing illustrated source remains unchanged; no new package is offered. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; no publication asserted.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.
