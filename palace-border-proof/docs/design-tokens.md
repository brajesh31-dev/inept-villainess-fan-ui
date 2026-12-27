# Palace Border Proof: visual system and customization

[Stylesheet](../palace-border-proof.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Existing .paper preview with dynamic border shorthand; plum accent independent from selected ink. Keep specimen content visible and summary text beside it, do not infer real material thickness from CSS.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Native width range1–12, border style double/solid/dashed, color field. Draw sets one CSS border shorthand width px + style + color on #proof. Summary reports width and uppercased style, not color. This is CSS visual preview only, not material thickness, physical ornament, print specification or engineering.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
