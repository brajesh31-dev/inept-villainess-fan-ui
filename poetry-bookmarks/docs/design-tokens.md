# Poetry Bookmarks: visual system and customization

[Stylesheet](../poetry-bookmarks.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Static paper card rows with title/page text and Remove, gold accent. Retain page number and accessible name; avoid color-only ordering. No actual poetry content or file rendering.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private local array stores label and whole page1–200. Add trims title and requires valid number; duplicates allowed because it always pushes new object. Display uses sorted copy by page ascending, not insertion order. Remove uses object identity; count all. No actual book, poem content retrieval, personal records or export.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
