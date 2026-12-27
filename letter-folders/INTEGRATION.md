# Integrating Letter Folders

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/ineptvillainess-letter-folders@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep authorized [source markup](index.html) as the selector contract; load [CSS](letter-folders.css) and deferred [classic script](letter-folders.js) once with markup in place. Isolate in document/iframe, not multiple identical IDs in the same DOM. No runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#folder` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#view` | `HTMLSelectElement` |  |
| `#letters` | `HTMLDivElement` |  |

Add trimmed nonempty title and selected folder appends object; duplicates permitted, input retained. View filters by folder or All, count is visible matching rows only. Remove deletes matching object identity, not all duplicate names; changing view never removes hidden records. No mail sending or real correspondence.

Host persistence is separate. No real identities or external service records. [API](API.md) · [Data contract](DATA-CONTRACT.md)
