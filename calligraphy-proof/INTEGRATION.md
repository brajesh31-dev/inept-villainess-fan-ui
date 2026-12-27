# Integrating Calligraphy Proof

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/ineptvillainess-calligraphy-proof@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep authorized [source markup](index.html) as the selector contract; load [CSS](calligraphy-proof.css) and deferred [classic script](calligraphy-proof.js) once with markup in place. Isolate in document/iframe, not multiple identical IDs in the same DOM. No runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#text` | `HTMLTextAreaElement` | maxlength=150 |
| `#size` | `HTMLInputElement` | type=range, min=16, max=40 |
| `#line` | `HTMLInputElement` | type=range, min=12, max=24 |

Native sample text mirrors literally using textContent; size sets inline px and line slider divided by ten sets unitless lineHeight. Summary reports numeric settings, even empty text. No font export, authentic handwriting generation or external content.

Host persistence is separate. No real identities or external service records. [API](API.md) · [Data contract](DATA-CONTRACT.md)
