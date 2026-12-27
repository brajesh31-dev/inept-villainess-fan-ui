# Festival Print Program

![Existing authorized source illustration](assets/festival-print-program.webp)

Calculate printed program sheet counts from mock pages and copies, with optional double-sided printing.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native pages 1–40, copies 1–200 must be integers. Duplex computes ceiling pages/2 per copy, otherwise pages. Invalid quantity sets Check quantities but leaves previous detail unchanged; blank coerces zero and fails. No print file/export, actual printing order or manufacturing guidance.

Two textual derived quantities, not physical imposition.

Open [index.html](index.html) or serve authorized source. The deferred [classic script](festival-print-program.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local values.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#pages` | `HTMLInputElement` | type=number, min=1, max=40 |
| `#copies` | `HTMLInputElement` | type=number, min=1, max=200 |
| `#duplex` | `HTMLInputElement` | type=checkbox |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#sheets` | `HTMLParagraphElement` |  |
| `#detail` | `HTMLDivElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/ineptvillainess-festival-print-program@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional craft, paper and ornamental models only.
