# Letter Folders

![Existing authorized source illustration](assets/letter-folders.webp)

File fictional correspondence notes into category folders and filter or remove entries.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Add trimmed nonempty title and selected folder appends object; duplicates permitted, input retained. View filters by folder or All, count is visible matching rows only. Remove deletes matching object identity, not all duplicate names; changing view never removes hidden records. No mail sending or real correspondence.

Visible matching cards and text count.

Open [index.html](index.html) or serve authorized source. The deferred [classic script](letter-folders.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local values.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#folder` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#view` | `HTMLSelectElement` |  |
| `#letters` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#letters` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/ineptvillainess-letter-folders@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional craft, paper and ornamental models only.
