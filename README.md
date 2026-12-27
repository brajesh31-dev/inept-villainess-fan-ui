# Though I Am an Inept Villainess – Unofficial Fan UI

25 independent, functional decorative silk, embroidery, poetry, palace festival and ornamental stationery controls. Inspired by [Though I Am an Inept Villainess](https://futsutsuka.net/en/), #5 in [Anime Corner Summer 2026 Anime of the Season](https://animecorner.me/summer-2026-anime-of-the-season-rankings/). Unofficial non-endorsed fan project. MIT covers original software only, not anime IP or fan artwork. Original generated fan-inspired art, no official frames, logos or copied manga. Fictional local arts and correspondence examples, no medical or harmful instructions, real personal records or external actions.

![Existing source silk folio cover](art/diary-cover.webp)

[Source gallery](https://brajesh31-dev.github.io/inept-villainess-fan-ui/) · [Design](DESIGN.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md)

**25 original independent controls · 26 existing WebP illustrations · zero production dependencies.** The lotus-pink, plum and gold arts folio is a fictional local stationery, poetry-text and ornamental model anthology. The visual scene supports real native inputs and calculated outputs. No real correspondence, guest records, event bookings, credential authentication, official seals, physical textile processes or harmful guidance.

## Contents

- [Local setup](#local-setup)
- [Components](#components)
- [Worked chapter recipes](#worked-chapter-recipes)
- [Architecture and state](#architecture-and-state)
- [Strict code-only distribution](#strict-code-only-distribution)
- [Verification and accessibility](#verification-and-accessibility)
- [Governance](#governance)

## Local setup

Serve the existing checkout with relative paths over loopback:

    python3 -m http.server 8080 --bind 127.0.0.1

Open localhost:8080. The gallery allows category and text search, working same-origin iframe preview and separate standalone link. Try chapter operates a real native document with independent state, not a picture. Clearing search/filter does not edit active local model; selecting another chapter or reloading starts a new document. A standalone source page needs no account, build or runtime dependency.

The original gallery has four groups:

- Silk & embroidery: 7 controls.
- Poetry & letters: 6 controls.
- Palace events: 6 controls.
- Ornamental print: 6 controls.

## Components

All 25 original source entries remain, with 26 existing WebP illustrations. All 25 original-code GitHub package identities and named prereleases were verified. Silk Diptych stays source-only due to fixed CSS WebP and named runtime.

| Group | Original illustration and source | Local operation | Strict v0.1.0 |
|---|---|---|---|
| Silk & embroidery | ![Existing Silk Diptych illustration](silk-diptych/assets/silk-diptych.webp) [Silk Diptych](silk-diptych/) | Compose two-panel original silk motif folio, apply trim/color/width and Undo. | Source-only (fixed art and names) |
| Silk & embroidery | ![Existing Thread Palette illustration](thread-palette/assets/thread-palette.webp) [Thread Palette](thread-palette/) | Compare three decorative silk color swatches and count distinct inks. | @brajesh31-dev/ineptvillainess-thread-palette@0.1.0 (GitHub verified) |
| Silk & embroidery | ![Existing Weave Comparison illustration](weave-comparison/assets/weave-comparison.webp) [Weave Comparison](weave-comparison/) | Compare two purely decorative textile print patterns, each with a selectable motif density. | @brajesh31-dev/ineptvillainess-weave-comparison@0.1.0 (GitHub verified) |
| Silk & embroidery | ![Existing Flower Symmetry illustration](flower-symmetry/assets/flower-symmetry.webp) [Flower Symmetry](flower-symmetry/) | Stamp a decorative symmetrical fabric grid; toggle mirror mode and undo edits. | @brajesh31-dev/ineptvillainess-flower-symmetry@0.1.0 (GitHub verified) |
| Silk & embroidery | ![Existing Ribbon Order illustration](ribbon-order/assets/ribbon-order.webp) [Ribbon Order](ribbon-order/) | Add decorative ribbon swatches and reorder them with undo. | @brajesh31-dev/ineptvillainess-ribbon-order@0.1.0 (GitHub verified) |
| Silk & embroidery | ![Existing Silk Proportion illustration](silk-proportion/assets/silk-proportion.webp) [Silk Proportion](silk-proportion/) | Compare decorative silk print dimensions and preserve selected aspect ratio. | @brajesh31-dev/ineptvillainess-silk-proportion@0.1.0 (GitHub verified) |
| Silk & embroidery | ![Existing Motif Catalog illustration](motif-catalog/assets/motif-catalog.webp) [Motif Catalog](motif-catalog/) | Filter a fictional embroidered motif catalog by theme and sort printed codes. | @brajesh31-dev/ineptvillainess-motif-catalog@0.1.0 (GitHub verified) |
| Poetry & letters | ![Existing Poetry Scroll illustration](poetry-scroll/assets/poetry-scroll.webp) [Poetry Scroll](poetry-scroll/) | Compose a fictional short poem with live scroll preview and local text export. | @brajesh31-dev/ineptvillainess-poetry-scroll@0.1.0 (GitHub verified) |
| Poetry & letters | ![Existing Verse Order illustration](verse-order/assets/verse-order.webp) [Verse Order](verse-order/) | Arrange four original sample verse slips in a chosen sequential pattern and check. | @brajesh31-dev/ineptvillainess-verse-order@0.1.0 (GitHub verified) |
| Poetry & letters | ![Existing Stationery Seal illustration](stationery-seal/assets/stationery-seal.webp) [Stationery Seal](stationery-seal/) | Design a fictional letter seal using decorative shape, color and initials, not official insignia. | @brajesh31-dev/ineptvillainess-stationery-seal@0.1.0 (GitHub verified) |
| Poetry & letters | ![Existing Letter Envelope illustration](letter-envelope/assets/letter-envelope.webp) [Letter Envelope](letter-envelope/) | Preview ornamental letter envelope proportions and a decorative flap using SVG. | @brajesh31-dev/ineptvillainess-letter-envelope@0.1.0 (GitHub verified) |
| Poetry & letters | ![Existing Letter Folders illustration](letter-folders/assets/letter-folders.webp) [Letter Folders](letter-folders/) | File fictional correspondence notes into category folders and filter or remove entries. | @brajesh31-dev/ineptvillainess-letter-folders@0.1.0 (GitHub verified) |
| Poetry & letters | ![Existing Calligraphy Proof illustration](calligraphy-proof/assets/calligraphy-proof.webp) [Calligraphy Proof](calligraphy-proof/) | Adjust sample decorative calligraphy font size and line spacing with actual live text. | @brajesh31-dev/ineptvillainess-calligraphy-proof@0.1.0 (GitHub verified) |
| Palace events | ![Existing Garden Gathering illustration](garden-gathering/assets/garden-gathering.webp) [Garden Gathering](garden-gathering/) | Add fictional activity names and times, sort time-of-day list; no date field or external schedule. | @brajesh31-dev/ineptvillainess-garden-gathering@0.1.0 (GitHub verified) |
| Palace events | ![Existing Flower Place Labels illustration](flower-place-labels/assets/flower-place-labels.webp) [Flower Place Labels](flower-place-labels/) | Create sample flower festival place labels with distinct titles and decorative color. | @brajesh31-dev/ineptvillainess-flower-place-labels@0.1.0 (GitHub verified) |
| Palace events | ![Existing Craft Supply Count illustration](craft-supply-count/assets/craft-supply-count.webp) [Craft Supply Count](craft-supply-count/) | Calculate total mock craft supplies from kit count and sample per-kit quantities. | @brajesh31-dev/ineptvillainess-craft-supply-count@0.1.0 (GitHub verified) |
| Palace events | ![Existing Lantern Paper Pattern illustration](lantern-paper-pattern/assets/lantern-paper-pattern.webp) [Lantern Paper Pattern](lantern-paper-pattern/) | Arrange decorative lantern illustration motifs in a graphic row with configurable count and alternating palette. | @brajesh31-dev/ineptvillainess-lantern-paper-pattern@0.1.0 (GitHub verified) |
| Palace events | ![Existing Garden Display Map illustration](garden-display-map/assets/garden-display-map.webp) [Garden Display Map](garden-display-map/) | Place decorative fictional garden display cards in a six-cell paper plan and move unique items. | @brajesh31-dev/ineptvillainess-garden-display-map@0.1.0 (GitHub verified) |
| Palace events | ![Existing Festival Print Program illustration](festival-print-program/assets/festival-print-program.webp) [Festival Print Program](festival-print-program/) | Calculate printed program sheet counts from mock pages and copies, with optional double-sided printing. | @brajesh31-dev/ineptvillainess-festival-print-program@0.1.0 (GitHub verified) |
| Ornamental print | ![Existing Lotus Medallion illustration](lotus-medallion/assets/lotus-medallion.webp) [Lotus Medallion](lotus-medallion/) | Design a decorative lotus medallion by adjusting petal count and ink color. | @brajesh31-dev/ineptvillainess-lotus-medallion@0.1.0 (GitHub verified) |
| Ornamental print | ![Existing Plum Gold Palette illustration](plum-gold-palette/assets/plum-gold-palette.webp) [Plum Gold Palette](plum-gold-palette/) | Compare decorative plum and gold ink swatches with an editable split proportion. | @brajesh31-dev/ineptvillainess-plum-gold-palette@0.1.0 (GitHub verified) |
| Ornamental print | ![Existing Flower Tile Puzzle illustration](flower-tile-puzzle/assets/flower-tile-puzzle.webp) [Flower Tile Puzzle](flower-tile-puzzle/) | Solve an ornamental four-tile print by swapping positions and checking the pattern sequence. | @brajesh31-dev/ineptvillainess-flower-tile-puzzle@0.1.0 (GitHub verified) |
| Ornamental print | ![Existing Poetry Bookmarks illustration](poetry-bookmarks/assets/poetry-bookmarks.webp) [Poetry Bookmarks](poetry-bookmarks/) | Create fictional poetry bookmarks with titles and page numbers, display sorted entries and remove them. | @brajesh31-dev/ineptvillainess-poetry-bookmarks@0.1.0 (GitHub verified) |
| Ornamental print | ![Existing Palace Border Proof illustration](palace-border-proof/assets/palace-border-proof.webp) [Palace Border Proof](palace-border-proof/) | Adjust actual decorative CSS stationery border width, style and ink. | @brajesh31-dev/ineptvillainess-palace-border-proof@0.1.0 (GitHub verified) |
| Ornamental print | ![Existing Folio Chapters illustration](folio-chapters/assets/folio-chapters.webp) [Folio Chapters](folio-chapters/) | Manage a fictional court arts folio with adding, selecting and removing chapter tabs. | @brajesh31-dev/ineptvillainess-folio-chapters@0.1.0 (GitHub verified) |

## Worked chapter recipes

These synthetic steps come from source code and existing native browser test scenarios, not a new observed pass. All poems are original text-only illustrations, never lyrics or music.

### Silk Diptych

**Try:** Use Enter to select Pink butterfly motif on left; select side 1 and Plum blossom; choose Diamond weave and width 13 then Apply, Undo.

**Expected:** Selected motif focus restored, DIAMOND WEAVE · 13 PX and right padding 13px, then LOTUS DOTS · 8 PX.

**Model boundary:** Separate motif and applied-trim snapshots; CSS uses fixed atlas and named source motifs, so held entirely source-only. No copied artwork or physical textile process. See [source page](silk-diptych/index.html), [runtime](silk-diptych/silk-diptych.js) and [style](silk-diptych/silk-diptych.css).

### Thread Palette

**Try:** Set second swatch to #c6a15c.

**Expected:** 2 DISTINCT THREADS and second card #C6A15C.

**Model boundary:** Counts distinct digital color strings; no physical thread matching or chemistry. See [source page](thread-palette/index.html), [runtime](thread-palette/thread-palette.js) and [style](thread-palette/thread-palette.css).

### Weave Comparison

**Try:** Set first density to 24.

**Expected:** 24 PX / 18 PX and actual left backgroundSize 24px 24px.

**Model boundary:** Decorative CSS pattern spacing, not fabric weaving instructions. See [source page](weave-comparison/index.html), [runtime](weave-comparison/weave-comparison.js) and [style](weave-comparison/weave-comparison.css).

### Flower Symmetry

**Try:** Stamp Cell 1 blank, then Undo.

**Expected:** 2 STAMPS, Cell 4 Gold exists, then 0 STAMPS.

**Model boundary:** Grid mirror stamps paired cells; snapshot restores entire edit, not one cell only. See [source page](flower-symmetry/index.html), [runtime](flower-symmetry/flower-symmetry.js) and [style](flower-symmetry/flower-symmetry.css).

### Ribbon Order

**Try:** Add default ribbon, select Plum, add, Move up 2, Undo.

**Expected:** Plum first then Gold first.

**Model boundary:** Local ordered swatch list; Undo restores previous array order. See [source page](ribbon-order/index.html), [runtime](ribbon-order/ribbon-order.js) and [style](ribbon-order/ribbon-order.css).

### Silk Proportion

**Try:** Choose width 80 and ratio 2.

**Expected:** 80 × 40.0 units.

**Model boundary:** Model arithmetic and CSS preview, not real cloth dimensions or material specification. See [source page](silk-proportion/index.html), [runtime](silk-proportion/silk-proportion.js) and [style](silk-proportion/silk-proportion.css).

### Motif Catalog

**Try:** Choose Flower theme, sort Code.

**Expected:** 2 MOTIFS, Peony first.

**Model boundary:** Filter/sort fixed fictional catalog data, no real catalog or purchasing. See [source page](motif-catalog/index.html), [runtime](motif-catalog/motif-catalog.js) and [style](motif-catalog/motif-catalog.css).

### Poetry Scroll

**Try:** Enter Evening lotus title and Quiet water body.

**Expected:** Evening lotus preview, 11 CHARS.

**Model boundary:** Character count uses string length (UTF-16 code units); optional local poem.txt is title/body plain text, no singing, music, audio or publishing. See [source page](poetry-scroll/index.html), [runtime](poetry-scroll/poetry-scroll.js) and [style](poetry-scroll/poetry-scroll.css).

### Verse Order

**Try:** Check initial order, move Morning lotus up then Evening breeze up; Check.

**Expected:** TRY AGAIN then CORRECT.

**Model boundary:** Four fixed original sample verse labels checked against a chosen sequence; a text ordering exercise, not music. See [source page](verse-order/index.html), [runtime](verse-order/verse-order.js) and [style](verse-order/verse-order.css).

### Stationery Seal

**Try:** Choose Diamond and enter LOT.

**Expected:** DIAMOND · LOT; one SVG polygon.

**Model boundary:** Generic ornamental shape and text only; not official insignia, authenticating seal or credential. No impersonation. See [source page](stationery-seal/index.html), [runtime](stationery-seal/stationery-seal.js) and [style](stationery-seal/stationery-seal.css).

### Letter Envelope

**Try:** Set flap height 80.

**Expected:** FLAP 80 UNITS; path includes 120 120.

**Model boundary:** Decorative model SVG shape, not actual envelope fit, post/mailing or construction specification. See [source page](letter-envelope/index.html), [runtime](letter-envelope/letter-envelope.js) and [style](letter-envelope/letter-envelope.css).

### Letter Folders

**Try:** Add default note, add Lotus verse in Poetry, filter Poetry and Remove.

**Expected:** 1 LETTERS then 0 LETTERS.

**Model boundary:** Filter limits visible entries and summary; local label/category only, no mailbox or external transmission. See [source page](letter-folders/index.html), [runtime](letter-folders/letter-folders.js) and [style](letter-folders/letter-folders.css).

### Calligraphy Proof

**Try:** Set size 32 and line value 20.

**Expected:** 32 PX · 2.0 LINE; proof fontSize 32px.

**Model boundary:** Actual digital text style/line multiplier, no calligraphic font file, music or physical inscription. See [source page](calligraphy-proof/index.html), [runtime](calligraphy-proof/calligraphy-proof.js) and [style](calligraphy-proof/calligraphy-proof.css).

### Garden Gathering

**Try:** Add default activity, then Tea at 13:00.

**Expected:** Tea first, 2 ACTIVITIES.

**Model boundary:** Actual data holds time/name only, sorted by time (old catalog mentions date but no date control). No real invitations, calendar or booking. See [source page](garden-gathering/index.html), [runtime](garden-gathering/garden-gathering.js) and [style](garden-gathering/garden-gathering.css).

### Flower Place Labels

**Try:** Add default Lotus table twice; Remove.

**Expected:** 1 LABELS, unique-title warning, then 0 LABELS.

**Model boundary:** Case-insensitive duplicate-title check, decorative color entry. Not a real guest or place record. See [source page](flower-place-labels/index.html), [runtime](flower-place-labels/flower-place-labels.js) and [style](flower-place-labels/flower-place-labels.css).

### Craft Supply Count

**Try:** Set six kits, then paper 5.

**Expected:** 30 ITEMS then 42 ITEMS.

**Model boundary:** Abstract item multiplication, not real inventory/order or safety quantities. See [source page](craft-supply-count/index.html), [runtime](craft-supply-count/craft-supply-count.js) and [style](craft-supply-count/craft-supply-count.css).

### Lantern Paper Pattern

**Try:** Set motif count 10.

**Expected:** 10 MOTIFS and ten generated spans.

**Model boundary:** Decorative CSS row, not real lantern construction, wiring, flame or lighting design. See [source page](lantern-paper-pattern/index.html), [runtime](lantern-paper-pattern/lantern-paper-pattern.js) and [style](lantern-paper-pattern/lantern-paper-pattern.css).

### Garden Display Map

**Try:** Select Area 1 Empty then Area 3 Empty with default Poetry.

**Expected:** 1/6 DISPLAYED; Area 3 Poetry.

**Model boundary:** Moves same unique display token between synthetic paper cells rather than duplicating; not a real map or route. See [source page](garden-display-map/index.html), [runtime](garden-display-map/garden-display-map.js) and [style](garden-display-map/garden-display-map.css).

### Festival Print Program

**Try:** Observe duplex result; uncheck duplex.

**Expected:** 45 sheets then 90 sheets.

**Model boundary:** Mock whole-page/copy count arithmetic, not actual printing service or production order. See [source page](festival-print-program/index.html), [runtime](festival-print-program/festival-print-program.js) and [style](festival-print-program/festival-print-program.css).

### Lotus Medallion

**Try:** Set petal count 12.

**Expected:** 12 PETALS and 12 SVG ellipses.

**Model boundary:** Decorative lotus rosette geometry only, not real botany or craft engineering. See [source page](lotus-medallion/index.html), [runtime](lotus-medallion/lotus-medallion.js) and [style](lotus-medallion/lotus-medallion.css).

### Plum Gold Palette

**Try:** Set split 70; first swatch #123456.

**Expected:** 70% / 30%; summary includes #123456.

**Model boundary:** Editable digital hard color split and complementary proportions; not claims of real ink matching or contrast. See [source page](plum-gold-palette/index.html), [runtime](plum-gold-palette/plum-gold-palette.js) and [style](plum-gold-palette/plum-gold-palette.css).

### Flower Tile Puzzle

**Try:** Click positions 1/2 then 3/4 and Check.

**Expected:** SOLVED.

**Model boundary:** Selected pair swaps fixed four values [2,1,4,3] to [1,2,3,4]; pressed state identifies selected position. See [source page](flower-tile-puzzle/index.html), [runtime](flower-tile-puzzle/flower-tile-puzzle.js) and [style](flower-tile-puzzle/flower-tile-puzzle.css).

### Poetry Bookmarks

**Try:** Add default, then Plum verse page 4; remove Plum verse.

**Expected:** Plum verse sorts first; 1 BOOKMARKS after removal.

**Model boundary:** Local title/page records, not actual book files or persistent reader. See [source page](poetry-bookmarks/index.html), [runtime](poetry-bookmarks/poetry-bookmarks.js) and [style](poetry-bookmarks/poetry-bookmarks.css).

### Palace Border Proof

**Try:** Set border width 9, style dashed.

**Expected:** 9 PX · DASHED; CSS borderStyle dashed.

**Model boundary:** Actual decorative CSS border properties, not fabrication or official document styling. See [source page](palace-border-proof/index.html), [runtime](palace-border-proof/palace-border-proof.js) and [style](palace-border-proof/palace-border-proof.css).

### Folio Chapters

**Try:** Add default Lotus garden; remove selected chapter; choose Poetry.

**Expected:** Lotus garden active, then 3 CHAPTERS, then Poetry active.

**Model boundary:** Unique title check uses exact case, active tab index clamped after removal. Focus restoration on tab selection; no file/project storage. See [source page](folio-chapters/index.html), [runtime](folio-chapters/folio-chapters.js) and [style](folio-chapters/folio-chapters.css).

## Architecture and state

    Source gallery -> search/category/active preview
                                         |
                           isolated standalone document
                                         |
                           native input/change/click
                                         |
                          local arrays/maps/geometry
                                         |
                         text/CSS/SVG/local download

    Strict package -> real installed JS/CSS response
                                    |
                     compatible synthetic consumer DOM
                                    |
                      native state/byte verification

Each source page runs its own document-global IIFE with native inputs and local state. The scripts are not reusable factory exports, classes, custom elements or documented CustomEvent APIs. Duplicate IDs collide across unmodified components, so isolate each document. Most native rendering rebuilds children and may alter focus; check actual behavior. Existing note, list and grid histories are local model-specific, not general persistent Undo or shared storage. Strict consumers supply their own compatible markup/labels and independently cleared presentation. See [Architecture](docs/ARCHITECTURE.md) and [Installation](docs/INSTALLATION.md).

## Strict code-only distribution

Audited source baseline 3f0bbf266f8169cb6e6b8b123b42b841735c0313 has no prior release reported. Preserve source manifest identity/version with private guard against accidental publishing. Existing 26 illustrated local archive installation tests verify art-bearing HTML source shape, not rights clearance or registry availability.

Verified GitHub strict v0.1.0 contains 24 generic original JS/CSS pairs and umbrella. Silk Diptych is entirely held because CSS refers to the original portrait atlas and JS embeds named franchise motif data. Do not simply remove image or rewrite source labels for eligibility; all source artworks and model behavior remain original. Eligible names follow @brajesh31-dev/ineptvillainess-<slug>@0.1.0; umbrella @brajesh31-dev/inept-villainess-fan-ui@0.1.0. Three destination/scope forms (GitHub organization, personal npm and organization npm) imply 25 identities per form, 75 offline verified archives. Public npm staging deferred.

Strict payload includes audited exact JS/CSS, approved code-focused documentation, original MIT license and necessary metadata only. It excludes complete HTML, all artwork and neutral replacement SVG, original example pages, named protected data beyond required package identity, source-side new type declarations, audio/media and tooling. No previous type declarations exist at audited baseline. Once actual verified archive exists, use isolated consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Consumer supplies compatible native markup and independently cleared art. Actual installed JS/CSS paths and response bytes must match audited source; use source markup/art only in separate authorized test fixtures, no source runtime fallback. See [Package inventory](docs/PACKAGES.md), [Release](docs/RELEASE.md), [Notice](NOTICE.md). No new package/release availability asserted.

## Verification and accessibility

Existing source browser suite has 25 chapter scenarios at 930, 390, 320 CSS px (75 cases), and gallery at three matching widths. It checks image decode, initial horizontal overflow, page errors, native interactions and gallery iframe state/fit. The smallest viewport uses reduced motion. With local test tooling:

    node tools/verify-all.cjs
    TEST_ONLY=thread-palette,garden-gathering node tools/test-components.cjs
    bash tools/verify-pack.sh

The last command tests 26 illustrated source archives (HTML/art), not strict archive proof. Actual original browser results, strict content and installed browser proof, Pages deployment, CodeQL/advisory and registry/release availability are independent. Report exact observed checks; a historical run or case count is not proof of new passing state.

Keyboard controls, focus restoration, pressed/disabled states, readable summaries and reduced motion are source conventions, not formal accessibility conformance. Inspect narrow reflow after dynamic state and actual screen-reader/focus behavior. Silk Diptych restores focused motif after redraw and Folio Chapters restores selected tab focus; other dynamic lists need review. See [Testing](docs/TESTING.md) and [Accessibility](docs/ACCESSIBILITY.md).

## Governance

| Guide | Purpose |
|---|---|
| [Architecture](docs/ARCHITECTURE.md) · [Installation](docs/INSTALLATION.md) | Independent DOM and strict consumer markup |
| [Package inventory](docs/PACKAGES.md) · [Release](docs/RELEASE.md) | Exact identity, one source hold, verified archive and release gates |
| [Testing](docs/TESTING.md) · [Accessibility](docs/ACCESSIBILITY.md) | Native UI evidence and remaining limits |
| [Security](SECURITY.md) · [Privacy](PRIVACY.md) | Synthetic local data and private reporting |
| [Design](DESIGN.md) · [Notice](NOTICE.md) · [License](LICENSE) | Original visual and software rights |
| [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Changelog](CHANGELOG.md) | Genuine contribution and truthful verification |

Do not use decorative seal output for authenticating official documents, real correspondence or impersonation. No real events, actual bookings, purchases, physical laboratory processes, audio, harmful or medical guidance.

## Verified release and archive inventory

The [v0.1.0 distribution inventory](docs/STAGING-INVENTORY.md) records 25 verified public GitHub package versions and named prereleases (24 controls plus umbrella) with 75 matching release attachments. Fifty public npm scope-specific archive variants are prepared offline, not submitted. All 26 canonical Pages URLs, sitemap and robots.txt responded HTTP 200.

    npm install @brajesh31-dev/inept-villainess-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
