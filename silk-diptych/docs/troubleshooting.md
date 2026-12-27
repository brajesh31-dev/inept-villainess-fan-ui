# Silk Diptych: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

Both sides use same committed trim/padding/ink. Apply records history even if unchanged. Switching side redraws and may discard pending trim edits. Undo history restores design only and updates selected motif for current side. Native disabled guard prevents empty undo. Held due both CSS artwork URL and named runtime, no exported new image or actual textile process.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

Choose trim Gold stripes, width12, Apply. Summary GOLD STRIPES · 12 PX. Undo restores LOTUS DOTS · 8 PX. Edit width without Apply then change side: width returns8. Fixture avoids clicking/copying named portrait content or generating images.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check silk-diptych/silk-diptych.js
node --test silk-diptych/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.
