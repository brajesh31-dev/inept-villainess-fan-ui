
# Accessibility review

Native labeled inputs, buttons, select controls, visible focus outlines, pressed/disabled state and text summaries are present in original folio. Gallery preview uses named same-origin iframe and standalone links, responsive CSS and reduced-motion handling. Source test suite verifies selected native transitions and initial overflow; no accessibility conformance certificate.

## Keyboard and focus

Navigate gallery search, groups, Try chapter button and standalone link by Tab/Shift+Tab and keyboard activation. Verify focus on preview heading and in actual iframe. Check Enter/Space buttons, arrow control fields, ordinary text editing. Silk Diptych explicitly restores motif-button focus after redraw; Folio Chapters restores focus after tab selection. Other re-rendered controls (Flower Symmetry, Ribbon Order, Verse Order and Flower Tile Puzzle, Letter Folders removal, Poetry Bookmarks removal) may replace focused nodes, check actual focus path. Pointer native tests do not establish keyboard behavior everywhere.

Check pressed or selected states, disabled boundaries, textual result and status after invalid/valid actions. For example Flower Tile selection label, mirrored grid state, unique title warning, category filters, digital hex values, explicit dimension and count, and tab active text. Do not rely only on hue, trim or photo. A status region may not announce every summary; inspect screen-reader output and compare expectation. Poetry text preview and local download should be operable without sound.

At 930, 390, 320px check initial and post-action overflow, longer synthetic strings, 200% zoom, meaningful touch target area, visible focus and text contrast on plum/rose/gold. Reduced motion must not hide state or change semantics. Not a formal contrast/zoom/manual screen-reader audit until performed and recorded.

## Strict host context

Verified original-code GitHub edition excludes all HTML/art and holds Silk Diptych, leaving 24 generic native IIFEs. Consumer supplies compatible native labels/markup and independent art, reviews actual contrast/focus and isolated document. Do not assume source keyboard evidence transfers to arbitrary markup. Installed JS/CSS path provenance and browser behavior checks separate from accessibility conformance. See [Testing](TESTING.md), [Architecture](ARCHITECTURE.md) and [Support](../SUPPORT.md).
