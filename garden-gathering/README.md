# Garden Gathering

![Existing authorized source illustration](assets/garden-gathering.webp)

Plan fictional peaceful garden gathering activities by date and time and display chronological program.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Add requires trimmed activity and nonempty native time; stores separate objects and sorts display by time string, equal times/duplicates allowed. Remove deletes selected object identity, field values retained. Invalid input silently adds nothing. No conflict check, actual gathering, invitations or reminders.

Chronological text cards with time/activity.

Open [index.html](index.html) or serve authorized source. The deferred [classic script](garden-gathering.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local values.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#activity` | `HTMLInputElement` | maxlength=40 |
| `#time` | `HTMLInputElement` | type=time |
| `#add` | `HTMLButtonElement` |  |
| `#events` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#events` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/ineptvillainess-garden-gathering@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional craft, paper and ornamental models only.
