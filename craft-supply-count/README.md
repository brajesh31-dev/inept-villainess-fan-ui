# Craft Supply Count

![Existing authorized source illustration](assets/craft-supply-count.webp)

Calculate total mock craft supplies from kit count and sample per-kit quantities.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native kits, paper per kit and ribbon per kit multiplied into two model counts, summary total n×(p+r). Every input redraws two cards. No purchases, craft safety, stock management or actual inventory.

Two count cards with literal units and separate total.

Open [index.html](index.html) or serve authorized source. The deferred [classic script](craft-supply-count.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local values.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#kits` | `HTMLInputElement` | type=range, min=1, max=20 |
| `#paper` | `HTMLInputElement` | type=range, min=1, max=10 |
| `#ribbon` | `HTMLInputElement` | type=range, min=1, max=10 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#supplies` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/ineptvillainess-craft-supply-count@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional craft, paper and ornamental models only.
