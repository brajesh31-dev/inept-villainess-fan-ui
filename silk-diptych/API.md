# Silk Diptych: native DOM API

[Source](index.html) · [Runtime](silk-diptych.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#side` | select; no declared attributes | change: select leaf and redraw committed state |
| `#trim` | select; no declared attributes | read native option on Apply |
| `#width` | input; type=range; min=3; max=16; value=8 | read requested CSS padding on Apply |
| `#ink` | input; type=color; value=#c6a15c | read chosen CSS ink on Apply |
| `#apply` | button; no declared attributes | click: commit trim snapshot |
| `#undo` | button; no declared attributes | click: restore prior design |

- `#side`: Left leaf (`0`), Right leaf (`1`)
- `#trim`: Lotus dots (`Lotus dots`), Gold stripes (`Gold stripes`), Diamond weave (`Diamond weave`)

Declared output nodes:

- `#summary` (span)
- `#motifs` (div)
- `#diptych` (div)
- `#left` (div)
- `#right` (div)
- `#caption` (p)
- `#status` (p) role=status

Two selected portrait indices and committed trim state (motif, padding width, ink), with snapshot history. Clicking motif commits selected side and redraws both leaves. Trim/width/ink fields only commit on Apply; any redraw restores these controls to committed values, discarding unapplied changes. Undo restores committed design snapshot, not selected side. Exact original CSS fixed WebP and original JS named franchise labels mean held from strict package.

Both sides use same committed trim/padding/ink. Apply records history even if unchanged. Switching side redraws and may discard pending trim edits. Undo history restores design only and updates selected motif for current side. Native disabled guard prevents empty undo. Held due both CSS artwork URL and named runtime, no exported new image or actual textile process.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
