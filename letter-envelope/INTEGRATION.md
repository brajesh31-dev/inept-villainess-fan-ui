# Integrating Letter Envelope

Proposed strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. Actual publication pending; public npm submission deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/ineptvillainess-letter-envelope@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep authorized [source markup](index.html) as the selector contract; load [CSS](letter-envelope.css) and deferred [classic script](letter-envelope.js) once with markup in place. Isolate in document/iframe, not multiple identical IDs in the same DOM. No runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#height` | `HTMLInputElement` | type=range, min=20, max=90 |
| `#shade` | `HTMLSelectElement` |  |

Flap height and shade rebuild fixed SVG rectangle and triangular flap path. Summary height in abstract units, not actual dimensions, folding instructions, postal compliance or export.

Host persistence is separate. No real identities or external service records. [API](API.md) · [Data contract](DATA-CONTRACT.md)
