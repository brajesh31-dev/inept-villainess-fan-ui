# Silk Proportion: visual system and customization

[Stylesheet](../silk-proportion.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Abstract rectangle with repeating diagonal gradient and double border, min-height30, inline width/aspect-ratio. Preserve text ratio and range labels; no physical design specification.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Width percentage25–100, ratio values1,1.5,2 represent width/height. Sets fabric style.width percentage and CSS aspectRatio; displays model w × w/r rounded one decimal. Native controls update on input. This is responsive graphic proportion only, not fabric size, cutting, craft/material procedure or production.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
