# Lantern Paper Pattern

![Existing authorized source illustration](assets/lantern-paper-pattern.webp)

Arrange decorative lantern illustration motifs in a graphic row with configurable count and alternating palette.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Count slider and palette select rebuild alternating decorative spans. Palette Lotus and gold uses pink/gold, other option plum/cream; summary count independent of color. No real lantern production, lighting or export.

Alternating decorative color spans; separate motif count.

Open [index.html](index.html) or serve authorized source. The deferred [classic script](lantern-paper-pattern.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local values.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#palette` | `HTMLSelectElement` |  |
| `#count` | `HTMLInputElement` | type=range, min=2, max=12 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#lanterns` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/ineptvillainess-lantern-paper-pattern@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional craft, paper and ornamental models only.
