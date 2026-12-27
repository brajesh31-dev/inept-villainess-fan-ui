# Accessibility: Letter Folders

Native folder/view selects and named Remove buttons; duplicate names require row context, redraw may lose focus.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#folder` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#view` | `HTMLSelectElement` |  |
| `#letters` | `HTMLDivElement` |  |

Native keyboard semantics apply; summary is separate from role=status, so do not assume every model redraw is announced. Review focus after generated node replacement, readable text and 930/390/320 CSS pixels, zoom and reduced-motion behavior. Review criteria are not certified conformance.

[Markup](index.html) · [Styles](letter-folders.css) · [Testing](TESTING.md)
