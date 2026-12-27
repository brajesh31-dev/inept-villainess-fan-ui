# Integrating Lantern Paper Pattern

Proposed strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. Actual publication pending; public npm submission deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/ineptvillainess-lantern-paper-pattern@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep authorized [source markup](index.html) as the selector contract; load [CSS](lantern-paper-pattern.css) and deferred [classic script](lantern-paper-pattern.js) once with markup in place. Isolate in document/iframe, not multiple identical IDs in the same DOM. No runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#palette` | `HTMLSelectElement` |  |
| `#count` | `HTMLInputElement` | type=range, min=2, max=12 |

Count slider and palette select rebuild alternating decorative spans. Palette Lotus and gold uses pink/gold, other option plum/cream; summary count independent of color. No real lantern production, lighting or export.

Host persistence is separate. No real identities or external service records. [API](API.md) · [Data contract](DATA-CONTRACT.md)
