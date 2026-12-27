# Accessibility: Calligraphy Proof

Labelled textarea and ranges; visible numeric summary; text and layout are independent of decoration.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#text` | `HTMLTextAreaElement` | maxlength=150 |
| `#size` | `HTMLInputElement` | type=range, min=16, max=40 |
| `#line` | `HTMLInputElement` | type=range, min=12, max=24 |

Native keyboard semantics apply; summary is separate from role=status, so do not assume every model redraw is announced. Review focus after generated node replacement, readable text and 930/390/320 CSS pixels, zoom and reduced-motion behavior. Review criteria are not certified conformance.

[Markup](index.html) · [Styles](calligraphy-proof.css) · [Testing](TESTING.md)
