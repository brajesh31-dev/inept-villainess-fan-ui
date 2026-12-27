# Integrating Garden Display Map

Proposed strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. Actual publication pending; public npm submission deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/ineptvillainess-garden-display-map@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep authorized [source markup](index.html) as the selector contract; load [CSS](garden-display-map.css) and deferred [classic script](garden-display-map.js) once with markup in place. Isolate in document/iframe, not multiple identical IDs in the same DOM. No runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#display` | `HTMLSelectElement` |  |
| `#garden` | `HTMLDivElement` |  |
| `#clear` | `HTMLButtonElement` |  |

Six mock area slots initialized Empty. Clicking places selected display; duplicate display moved from old slot to chosen slot. Existing target display displaced, not relocated. Empty clears only selected area; Clear resets all. Fictional layout only, not real route or event setup.

Host persistence is separate. No real identities or external service records. [API](API.md) · [Data contract](DATA-CONTRACT.md)
