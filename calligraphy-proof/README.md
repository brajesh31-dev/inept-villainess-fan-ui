# Calligraphy Proof

![Existing authorized source illustration](assets/calligraphy-proof.webp)

Adjust sample decorative calligraphy font size and line spacing with actual live text.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native sample text mirrors literally using textContent; size sets inline px and line slider divided by ten sets unitless lineHeight. Summary reports numeric settings, even empty text. No font export, authentic handwriting generation or external content.

Literal typographic proof with scaled font and line spacing.

Open [index.html](index.html) or serve authorized source. The deferred [classic script](calligraphy-proof.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local values.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#text` | `HTMLTextAreaElement` | maxlength=150 |
| `#size` | `HTMLInputElement` | type=range, min=16, max=40 |
| `#line` | `HTMLInputElement` | type=range, min=12, max=24 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#proof` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/ineptvillainess-calligraphy-proof@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional craft, paper and ornamental models only.
