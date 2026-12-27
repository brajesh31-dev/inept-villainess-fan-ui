# Folio Chapters

![Existing authorized source illustration](assets/folio-chapters.webp)

Manage a fictional court arts folio with adding, selecting and removing chapter tabs.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Initial Silk/Poetry/Letters, active index zero. Add trims nonempty title, case-sensitive uniqueness, appends and selects. Remove deletes active entry; index clamped to remaining range; empty shows No chapters/disabled remove. No undo or manuscript storage.

Chapter strip, active text and total count.

Open [index.html](index.html) or serve authorized source. The deferred [classic script](folio-chapters.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local values.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#add` | `HTMLButtonElement` |  |
| `#remove` | `HTMLButtonElement` |  |
| `#tabs` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tabs` | `HTMLDivElement` |  |
| `#active` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/ineptvillainess-folio-chapters@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional craft, paper and ornamental models only.
