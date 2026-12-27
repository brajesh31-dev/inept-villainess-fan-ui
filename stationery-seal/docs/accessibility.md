# Stationery Seal: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labeled shape select, color picker, initials text; update on native input. SVG accessible name describes fictional seal. Numeric/visual state is decorative; summary shows shape and letters. Controls persist while SVG reconstructed.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Native maxlength3 applies to editing; uppercase conversion can expand Unicode unexpectedly. No trim or nonempty check. Shape selection is fixed options; preview literal initials not actual signing. No file output, authentication or credential service.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
