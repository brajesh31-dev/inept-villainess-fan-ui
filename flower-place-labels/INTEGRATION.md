# Integrating Flower Place Labels

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/ineptvillainess-flower-place-labels@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep authorized [source markup](index.html) as the selector contract; load [CSS](flower-place-labels.css) and deferred [classic script](flower-place-labels.js) once with markup in place. Isolate in document/iframe, not multiple identical IDs in the same DOM. No runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#shade` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#labels` | `HTMLDivElement` |  |

Trim nonempty title, reject duplicates case-insensitively. Add stores title/shade, appends card, sets Label added. Remove splices current index and redraws; removal does not clear previous status. No print file, actual event guests or invitations.

Host persistence is separate. No real identities or external service records. [API](API.md) · [Data contract](DATA-CONTRACT.md)
