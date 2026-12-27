# Verse Order

![Original fan-inspired decorative folio illustration](assets/verse-order.webp)

Arrange four original sample verse slips in a chosen sequential pattern and check.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Four fixed short invented source labels constitute a deterministic text ordering puzzle. Initial permutation swaps first two and last two. Move Up swaps selected row with immediately preceding position. First row disabled. Check compares exact goal order and writes summary CORRECT/TRY AGAIN; move does not update verdict, so previous verdict can be stale until Check. Reset fixed permutation and clears summary. No poetry generation, music or audio.

## Worked interaction

Check initial order: TRY AGAIN. Move second row up, then fourth up, Check CORRECT. Move second row up again and verdict remains CORRECT until Check, then TRY AGAIN. Reset clears verdict. Fixture uses row positions only, no reproduction of verse labels.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](verse-order.js), [stylesheet](verse-order.css) and its source illustration path. This is a fictional independent ornamental stationery and craft model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/ineptvillainess-verse-order@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/ineptvillainess-verse-order@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only. Compatible independently authorized host markup required. Public npm staging remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
