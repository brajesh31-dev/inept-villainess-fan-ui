# Accessibility: Folio Chapters

Generated buttons expose aria-pressed and restore focus on selection. These are pressed buttons, not ARIA tablist with arrow navigation.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#add` | `HTMLButtonElement` |  |
| `#remove` | `HTMLButtonElement` |  |
| `#tabs` | `HTMLDivElement` |  |

Native keyboard semantics apply; summary is separate from role=status, so do not assume every model redraw is announced. Review focus after generated node replacement, readable text and 930/390/320 CSS pixels, zoom and reduced-motion behavior. Review criteria are not certified conformance.

[Markup](index.html) · [Styles](folio-chapters.css) · [Testing](TESTING.md)
