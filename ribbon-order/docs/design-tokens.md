# Ribbon Order: visual system and customization

[Stylesheet](../ribbon-order.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Card rows have inline18px colored left border on strong label, named move button. Preserve text label and one-based Move up names, not color-only ordering. No physical ribbon fabrication.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private array of selected ribbon labels. Add appends current native choice, repeats permitted, records previous array. Generated Move up swaps with preceding element and records history, first row disabled. Undo pops only latest edit, restoring exact order or prior count. No remove except Undo, no reset except reload. Fictional color-strip ordering only.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
