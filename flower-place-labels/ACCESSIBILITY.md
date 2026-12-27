# Accessibility: Flower Place Labels

Native title/shade label, named Remove buttons, text shade alongside color. Recreated card may lose focus.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#shade` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#labels` | `HTMLDivElement` |  |

Native keyboard semantics apply; summary is separate from role=status, so do not assume every model redraw is announced. Review focus after generated node replacement, readable text and 930/390/320 CSS pixels, zoom and reduced-motion behavior. Review criteria are not certified conformance.

[Markup](index.html) · [Styles](flower-place-labels.css) · [Testing](TESTING.md)
