# Poetry Scroll: visual system and customization

[Stylesheet](../poetry-scroll.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Scroll double gold border, pale background and 20px Georgia 1.6 line-height body with pre-wrap. Keep line breaks and readable text at zoom; contrast and typography not certification.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Native title and text fields mirrored raw via textContent into preview heading/body. Summary uses JavaScript string length of body only, counts UTF-16 code units rather than words or graphemes. Existing explicit download concatenates title newline body as plain text. This is a local text-only ornamental preview, no music, audio, performance or publication.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
