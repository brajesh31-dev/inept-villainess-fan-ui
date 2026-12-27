# Verse Order: visual system and customization

[Stylesheet](../verse-order.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Static row cards with original text labels and Move Up buttons. Preserve order cues, disabled state and explicit verdict. No lyrics, playback, sound, protected content reconstruction or new visual asset.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Four fixed short invented source labels constitute a deterministic text ordering puzzle. Initial permutation swaps first two and last two. Move Up swaps selected row with immediately preceding position. First row disabled. Check compares exact goal order and writes summary CORRECT/TRY AGAIN; move does not update verdict, so previous verdict can be stale until Check. Reset fixed permutation and clears summary. No poetry generation, music or audio.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
