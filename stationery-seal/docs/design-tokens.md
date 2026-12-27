# Stationery Seal: visual system and customization

[Stylesheet](../stationery-seal.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Existing original SVG viewBox220×200 with filled geometry and light centered text. Preserve independently readable labels and color contrast; never imply official seal or authorization.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Existing decorative SVG draws one chosen geometric silhouette: circle, diamond polygon or square rect plus separate text. Ink fill selected; initials native string uppercased using JS and assigned as textContent. Summary shape/initials. No export, official seal, signature, credential, identity or authorization verification.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
