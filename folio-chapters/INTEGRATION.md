# Integrating Folio Chapters

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/ineptvillainess-folio-chapters@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep authorized [source markup](index.html) as the selector contract; load [CSS](folio-chapters.css) and deferred [classic script](folio-chapters.js) once with markup in place. Isolate in document/iframe, not multiple identical IDs in the same DOM. No runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#add` | `HTMLButtonElement` |  |
| `#remove` | `HTMLButtonElement` |  |
| `#tabs` | `HTMLDivElement` |  |

Initial Silk/Poetry/Letters, active index zero. Add trims nonempty title, case-sensitive uniqueness, appends and selects. Remove deletes active entry; index clamped to remaining range; empty shows No chapters/disabled remove. No undo or manuscript storage.

Host persistence is separate. No real identities or external service records. [API](API.md) · [Data contract](DATA-CONTRACT.md)
