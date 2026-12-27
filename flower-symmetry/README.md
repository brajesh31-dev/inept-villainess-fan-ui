# Flower Symmetry

![Existing authorized source illustration](assets/flower-symmetry.webp)

Stamp a decorative symmetrical fabric grid; toggle mirror mode and undo edits.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Sixteen cells with selected ink. Each stamp snapshots grid, sets selected cell and horizontal mirror partner if enabled. Stamping same ink still snapshots; mirror toggle applies only future stamps, not existing grid. Undo restores previous snapshot; no erase tool or export. Pure decorative puzzle.

4×4 motifs, color plus stamped label count.

Open [index.html](index.html) or serve authorized source. The deferred [classic script](flower-symmetry.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local values.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ink` | `HTMLSelectElement` |  |
| `#mirror` | `HTMLInputElement` | type=checkbox |
| `#grid` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#grid` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/ineptvillainess-flower-symmetry@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional craft, paper and ornamental models only.
