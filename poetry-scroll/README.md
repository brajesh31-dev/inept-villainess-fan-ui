# Poetry Scroll

![Original fan-inspired decorative folio illustration](assets/poetry-scroll.webp)

Compose a fictional short poem with live scroll preview and local text export.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Native title and text fields mirrored raw via textContent into preview heading/body. Summary uses JavaScript string length of body only, counts UTF-16 code units rather than words or graphemes. Existing explicit download concatenates title newline body as plain text. This is a local text-only ornamental preview, no music, audio, performance or publication.

## Worked interaction

Set title Paper note and body two neutral prose lines: Fold paper. then Set aside. Summary 22 CHARS including newline. Clear body gives0, title unchanged. No download executed.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](poetry-scroll.js), [stylesheet](poetry-scroll.css) and its source illustration path. This is a fictional independent ornamental stationery and craft model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/ineptvillainess-poetry-scroll@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/ineptvillainess-poetry-scroll@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only. Compatible independently authorized host markup required. Public npm staging remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
