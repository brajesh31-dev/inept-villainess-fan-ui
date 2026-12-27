# Integrating Festival Print Program

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/ineptvillainess-festival-print-program@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep authorized [source markup](index.html) as the selector contract; load [CSS](festival-print-program.css) and deferred [classic script](festival-print-program.js) once with markup in place. Isolate in document/iframe, not multiple identical IDs in the same DOM. No runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#pages` | `HTMLInputElement` | type=number, min=1, max=40 |
| `#copies` | `HTMLInputElement` | type=number, min=1, max=200 |
| `#duplex` | `HTMLInputElement` | type=checkbox |

Native pages 1–40, copies 1–200 must be integers. Duplex computes ceiling pages/2 per copy, otherwise pages. Invalid quantity sets Check quantities but leaves previous detail unchanged; blank coerces zero and fails. No print file/export, actual printing order or manufacturing guidance.

Host persistence is separate. No real identities or external service records. [API](API.md) · [Data contract](DATA-CONTRACT.md)
