# Accessibility: Festival Print Program

Native numeric labels and duplex checkbox, read sheets validity before detail; no live-region assumption.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#pages` | `HTMLInputElement` | type=number, min=1, max=40 |
| `#copies` | `HTMLInputElement` | type=number, min=1, max=200 |
| `#duplex` | `HTMLInputElement` | type=checkbox |

Native keyboard semantics apply; summary is separate from role=status, so do not assume every model redraw is announced. Review focus after generated node replacement, readable text and 930/390/320 CSS pixels, zoom and reduced-motion behavior. Review criteria are not certified conformance.

[Markup](index.html) · [Styles](festival-print-program.css) · [Testing](TESTING.md)
