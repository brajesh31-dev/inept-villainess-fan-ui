# Verse Order: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Generated rows have native Up [label] buttons with first disabled. Rebuild replaces row controls without explicit focus restoration. Persistent Check/Reset provide clear review. Check verdict not automatically tied to subsequent edits; inspect actual ordering and recompute verdict.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: No separate undo; manual adjacent movement or Reset. Raw callback assumes enabled row index, do not bypass disabled first row. Fixed text labels are a local ordering model, not music or evaluation of actual poetry. No export or external service.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
