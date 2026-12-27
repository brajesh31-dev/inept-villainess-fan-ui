# Poetry Bookmarks

![Original fan-inspired decorative folio illustration](assets/poetry-bookmarks.webp)

Create fictional poetry bookmarks with titles and page numbers, display sorted entries and remove them.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Private local array stores label and whole page1–200. Add trims title and requires valid number; duplicates allowed because it always pushes new object. Display uses sorted copy by page ascending, not insertion order. Remove uses object identity; count all. No actual book, poem content retrieval, personal records or export.

## Worked interaction

Enter title Paper note, page40; Add one bookmark. Set page5 and Add another. Two rows with page5 first. Remove first row; page40 remains. Set page0 and Add, no count increase. Reload empty.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](poetry-bookmarks.js), [stylesheet](poetry-bookmarks.css) and its source illustration path. This is a fictional independent ornamental stationery and craft model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/ineptvillainess-poetry-bookmarks@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/ineptvillainess-poetry-bookmarks@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only. Compatible independently authorized host markup required. Public npm staging remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
