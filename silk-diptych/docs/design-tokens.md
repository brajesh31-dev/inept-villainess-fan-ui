# Silk Diptych: visual system and customization

[Stylesheet](../silk-diptych.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Existing source portrait sprite background uses fixed WebP; selected leaf and trim use CSS grid and original repeated decorative patterns. Narrow view reduces motif columns, padding transition respects existing reduced-motion rules. Do not extract or recreate portrait artwork; source-gallery-only.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Two selected portrait indices and committed trim state (motif, padding width, ink), with snapshot history. Clicking motif commits selected side and redraws both leaves. Trim/width/ink fields only commit on Apply; any redraw restores these controls to committed values, discarding unapplied changes. Undo restores committed design snapshot, not selected side. Exact original CSS fixed WebP and original JS named franchise labels mean held from strict package.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
