# Integrating Craft Supply Count

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/ineptvillainess-craft-supply-count@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep authorized [source markup](index.html) as the selector contract; load [CSS](craft-supply-count.css) and deferred [classic script](craft-supply-count.js) once with markup in place. Isolate in document/iframe, not multiple identical IDs in the same DOM. No runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#kits` | `HTMLInputElement` | type=range, min=1, max=20 |
| `#paper` | `HTMLInputElement` | type=range, min=1, max=10 |
| `#ribbon` | `HTMLInputElement` | type=range, min=1, max=10 |

Native kits, paper per kit and ribbon per kit multiplied into two model counts, summary total n×(p+r). Every input redraws two cards. No purchases, craft safety, stock management or actual inventory.

Host persistence is separate. No real identities or external service records. [API](API.md) · [Data contract](DATA-CONTRACT.md)
