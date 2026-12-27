# Accessibility: Letter Envelope

Native range/select and textual height; decorative SVG label.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#height` | `HTMLInputElement` | type=range, min=20, max=90 |
| `#shade` | `HTMLSelectElement` |  |

Native keyboard semantics apply; summary is separate from role=status, so do not assume every model redraw is announced. Review focus after generated node replacement, readable text and 930/390/320 CSS pixels, zoom and reduced-motion behavior. Review criteria are not certified conformance.

[Markup](index.html) · [Styles](letter-envelope.css) · [Testing](TESTING.md)
