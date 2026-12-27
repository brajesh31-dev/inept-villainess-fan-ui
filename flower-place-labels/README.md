# Flower Place Labels

![Existing authorized source illustration](assets/flower-place-labels.webp)

Create sample flower festival place labels with distinct titles and decorative color.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Trim nonempty title, reject duplicates case-insensitively. Add stores title/shade, appends card, sets Label added. Remove splices current index and redraws; removal does not clear previous status. No print file, actual event guests or invitations.

Paper label cards use shade-specific soft background and literal name.

Open [index.html](index.html) or serve authorized source. The deferred [classic script](flower-place-labels.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local values.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#shade` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#labels` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#labels` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/ineptvillainess-flower-place-labels@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional craft, paper and ornamental models only.
