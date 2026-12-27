# Palace Border Proof: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labelled range, select and color controls use input. Existing preview remains static; summary width/style and native color value provide independent textual state. Color picker behavior varies by browser. Contrast warrants manual review.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Requested width is CSS pixels, not a physical measurement. Double border visual stroke splitting depends on browser rendering and small selected widths; summary reports selected value, not calculated stroke segments. No physical fabrication or export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
