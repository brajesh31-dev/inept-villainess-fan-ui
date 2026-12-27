# Integrating Flower Symmetry

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/ineptvillainess-flower-symmetry@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep authorized [source markup](index.html) as the selector contract; load [CSS](flower-symmetry.css) and deferred [classic script](flower-symmetry.js) once with markup in place. Isolate in document/iframe, not multiple identical IDs in the same DOM. No runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ink` | `HTMLSelectElement` |  |
| `#mirror` | `HTMLInputElement` | type=checkbox |
| `#grid` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Sixteen cells with selected ink. Each stamp snapshots grid, sets selected cell and horizontal mirror partner if enabled. Stamping same ink still snapshots; mirror toggle applies only future stamps, not existing grid. Undo restores previous snapshot; no erase tool or export. Pure decorative puzzle.

Host persistence is separate. No real identities or external service records. [API](API.md) · [Data contract](DATA-CONTRACT.md)
