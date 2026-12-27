# Silk Diptych: standalone integration and software distribution

[Source](../index.html) · [DOM contract](data-contract.md) · [Package manifest](../package.json)

Serve collection on loopback HTTP and open `/silk-diptych/index.html`.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

```html
<iframe src="silk-diptych/index.html" title="Silk Diptych interactive panel"></iframe>
```

The illustrated source has sibling HTML, JS, CSS and raster assets. It is not a reusable module or custom element: its private IIFE queries the whole document. Use independent iframe documents for multiple instances, unique IDs, same-origin access for inspected fixture DOM only, and native events rather than global state writes. No cross-origin message bridge.

## Source-gallery-only boundary

Reserved historical name `@brajesh31-dev/ineptvillainess-silk-diptych` v0.1.0; existing illustrated source remains unchanged. Exact original runtime embeds franchise character labels and the existing CSS hardcodes a source WebP, so this component is excluded from the strict new code-only candidate even if artwork is omitted. Do not redistribute source presets or assume an artwork-free archive resolves that boundary. The new selector declarations are source documentation only. No registry install or public npm submission offered.

## Host-specific constraints

Both sides use same committed trim/padding/ink. Apply records history even if unchanged. Switching side redraws and may discard pending trim edits. Undo history restores design only and updates selected motif for current side. Native disabled guard prevents empty undo. Held due both CSS artwork URL and named runtime, no exported new image or actual textile process.

The [scenario](../tests/fixtures/scenario.json) describes the exact initial and post-action observations expected from a compatible isolated native host.
