# Integrating Garden Gathering

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, source-only types and media. Compatible authorized host markup required. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/ineptvillainess-garden-gathering@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep authorized [source markup](index.html) as the selector contract; load [CSS](garden-gathering.css) and deferred [classic script](garden-gathering.js) once with markup in place. Isolate in document/iframe, not multiple identical IDs in the same DOM. No runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#activity` | `HTMLInputElement` | maxlength=40 |
| `#time` | `HTMLInputElement` | type=time |
| `#add` | `HTMLButtonElement` |  |
| `#events` | `HTMLDivElement` |  |

Add requires trimmed activity and nonempty native time; stores separate objects and sorts display by time string, equal times/duplicates allowed. Remove deletes selected object identity, field values retained. Invalid input silently adds nothing. No conflict check, actual gathering, invitations or reminders.

Host persistence is separate. No real identities or external service records. [API](API.md) · [Data contract](DATA-CONTRACT.md)
