# Accessibility: Garden Gathering

Native time/text labels; named Remove can repeat, use card context; redraw may lose focus.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#activity` | `HTMLInputElement` | maxlength=40 |
| `#time` | `HTMLInputElement` | type=time |
| `#add` | `HTMLButtonElement` |  |
| `#events` | `HTMLDivElement` |  |

Native keyboard semantics apply; summary is separate from role=status, so do not assume every model redraw is announced. Review focus after generated node replacement, readable text and 930/390/320 CSS pixels, zoom and reduced-motion behavior. Review criteria are not certified conformance.

[Markup](index.html) · [Styles](garden-gathering.css) · [Testing](TESTING.md)
