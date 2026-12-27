# Silk Diptych: actual DOM state and data contract

[Implementation](../silk-diptych.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#side` | select; no declared attributes | change: select leaf and redraw committed state |
| `#trim` | select; no declared attributes | read native option on Apply |
| `#width` | input; type=range; min=3; max=16; value=8 | read requested CSS padding on Apply |
| `#ink` | input; type=color; value=#c6a15c | read chosen CSS ink on Apply |
| `#apply` | button; no declared attributes | click: commit trim snapshot |
| `#undo` | button; no declared attributes | click: restore prior design |

- `#side`: Left leaf (`0`), Right leaf (`1`)
- `#trim`: Lotus dots (`Lotus dots`), Gold stripes (`Gold stripes`), Diamond weave (`Diamond weave`)

## Declared outputs

- `#summary` (span)
- `#motifs` (div)
- `#diptych` (div)
- `#left` (div)
- `#right` (div)
- `#caption` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Two selected portrait indices and committed trim state (motif, padding width, ink), with snapshot history. Clicking motif commits selected side and redraws both leaves. Trim/width/ink fields only commit on Apply; any redraw restores these controls to committed values, discarding unapplied changes. Undo restores committed design snapshot, not selected side. Exact original CSS fixed WebP and original JS named franchise labels mean held from strict package.

## Edge behavior

Both sides use same committed trim/padding/ink. Apply records history even if unchanged. Switching side redraws and may discard pending trim edits. Undo history restores design only and updates selected motif for current side. Native disabled guard prevents empty undo. Held due both CSS artwork URL and named runtime, no exported new image or actual textile process.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
