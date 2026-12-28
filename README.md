# Witch Hat Atelier – Unofficial Fan UI

25 independent functional fictional ink studio, decorative geometry, workshop and puzzle instruments. Inspired by [Witch Hat Atelier](https://tongari-anime.com/en/character/) winner of [Anime Trending Spring 2026 New Anime of the Season](https://www.animetrending.com/ata/seasonal/winners/spring-2026). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not clinical assessment or personal profiling; no external actions.

![Existing original ink and parchment atelier cover](art/diary-cover.webp)

[Live source gallery](https://brajesh31-dev.github.io/witch-hat-atelier-fan-ui/) · [Design](DESIGN.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md)

**25 independent native controls · 26 existing illustrations · fictional local models · zero runtime dependencies.** Warm parchment, forest teal, ochre and vermilion paper panels pair textured illustrations with actual editable native model state. Use invented records only: no actual records, messages, commerce, clinical or financial advice, navigation, targeting or practical fabrication.

## Contents

- [Run locally](#run-locally)
- [Components](#components)
- [Worked chapter recipes](#worked-chapter-recipes)
- [Architecture](#architecture)
- [Strict distribution](#strict-distribution)
- [Verification and accessibility](#verification-and-accessibility)
- [Governance](#governance)

## Run locally

Serve complete authorized source over loopback:

    python3 -m http.server 8080 --bind 127.0.0.1

Open localhost:8080. Filter and search the original chapter cards, select Try to load a standalone page in a same-origin preview, or open its independent link. Filtering changes visible cards, not the chapter model; changing preview document or reloading initializes local state. Native runtime requires no account or external service.

The actual gallery categories:

- Studio: 7 controls.
- Geometry: 6 controls.
- Workshop: 6 controls.
- Puzzles: 6 controls.

## Components

All source pages and 26 existing illustration references are preserved. 24 individual original-code GitHub versions and the umbrella have been verified; Design Stamps remains source-only due fixed artwork and named runtime.

| Group | Chapter and source art | Functional model | Verified GitHub strict v0.1.0 |
|---|---|---|---|
| Studio | ![Existing Design Stamps illustration](design-stamps/assets/design-stamps.webp) [Design Stamps](design-stamps/) | Place four original illustrated apprentice design cards into a framed storybook page, move or swap cards and undo each composition change. | Source-only (fixed CSS art/named runtime) |
| Studio | ![Existing Ink Tray illustration](ink-tray/assets/ink-tray.webp) [Ink Tray](ink-tray/) | Allocate four fictional decorative ink swatches to an eight-slot tray; change selection, remove swatches and clear. | @brajesh31-dev/atelier-ink-tray@0.1.0 (GitHub verified) |
| Studio | ![Existing Ink Blend illustration](ink-blend/assets/ink-blend.webp) [Ink Blend](ink-blend/) | Digital RGB interpolation and readonly hex field for manual copying; no clipboard API or actual ink chemistry. | @brajesh31-dev/atelier-ink-blend@0.1.0 (GitHub verified) |
| Studio | ![Existing Border Drawing illustration](border-drawing/assets/border-drawing.webp) [Border Drawing](border-drawing/) | Design a decorative parchment border with adjustable repeated motif, spacing and ink color. | @brajesh31-dev/atelier-border-drawing@0.1.0 (GitHub verified) |
| Studio | ![Existing Paper Strip illustration](paper-strip/assets/paper-strip.webp) [Paper Strip](paper-strip/) | Calculate decorative paper-strip lengths, total used and leftover from a virtual sheet length. | @brajesh31-dev/atelier-paper-strip@0.1.0 (GitHub verified) |
| Studio | ![Existing Stamp Library illustration](stamp-library/assets/stamp-library.webp) [Stamp Library](stamp-library/) | Search fictional decorative stamp designs by motif and sort them by name or shape count. | @brajesh31-dev/atelier-stamp-library@0.1.0 (GitHub verified) |
| Studio | ![Existing Cloth Swatches illustration](cloth-swatches/assets/cloth-swatches.webp) [Cloth Swatches](cloth-swatches/) | Compose a virtual textile swatch with adjustable plaid stripe width, color and orientation. | @brajesh31-dev/atelier-cloth-swatches@0.1.0 (GitHub verified) |
| Geometry | ![Existing Star Rosette illustration](star-rosette/assets/star-rosette.webp) [Star Rosette](star-rosette/) | Draw a purely decorative symmetrical rosette with adjustable point count and radius. Pure decorative graphics only, no actual orientation, navigation or targeting. | @brajesh31-dev/atelier-star-rosette@0.1.0 (GitHub verified) |
| Geometry | ![Existing Flower Repeat illustration](flower-repeat/assets/flower-repeat.webp) [Flower Repeat](flower-repeat/) | Generate a decorative repeating flower motif in a grid with adjustable rows, columns and color. | @brajesh31-dev/atelier-flower-repeat@0.1.0 (GitHub verified) |
| Geometry | ![Existing Window Mosaic illustration](window-mosaic/assets/window-mosaic.webp) [Window Mosaic](window-mosaic/) | Paint a decorative geometric window grid; optionally mirror a stroke and undo. | @brajesh31-dev/atelier-window-mosaic@0.1.0 (GitHub verified) |
| Geometry | ![Existing Compass Art illustration](compass-art/assets/compass-art.webp) [Compass Art](compass-art/) | Draw purely decorative concentric circles and radial lines with an adjustable count and rotation. Pure decorative graphics only, no actual orientation, navigation or targeting. | @brajesh31-dev/atelier-compass-art@0.1.0 (GitHub verified) |
| Geometry | ![Existing Paper Petals illustration](paper-petals/assets/paper-petals.webp) [Paper Petals](paper-petals/) | Construct a purely decorative fold pattern from adjustable petal count and size. Pure decorative graphics only, no actual orientation, navigation or targeting. | @brajesh31-dev/atelier-paper-petals@0.1.0 (GitHub verified) |
| Geometry | ![Existing Tapestry Grid illustration](tapestry-grid/assets/tapestry-grid.webp) [Tapestry Grid](tapestry-grid/) | Toggle individual tapestry stitch cells and compare the resulting row and column counts. | @brajesh31-dev/atelier-tapestry-grid@0.1.0 (GitHub verified) |
| Workshop | ![Existing Lesson Cards illustration](lesson-cards/assets/lesson-cards.webp) [Lesson Cards](lesson-cards/) | Reorder fictional atelier lesson cards with move controls, track completed lessons and restore the initial order. | @brajesh31-dev/atelier-lesson-cards@0.1.0 (GitHub verified) |
| Workshop | ![Existing Supply Ledger illustration](supply-ledger/assets/supply-ledger.webp) [Supply Ledger](supply-ledger/) | Track fictional craft points against a 60-point allowance, reject excess spending and undo transactions. | @brajesh31-dev/atelier-supply-ledger@0.1.0 (GitHub verified) |
| Workshop | ![Existing Project Stages illustration](project-stages/assets/project-stages.webp) [Project Stages](project-stages/) | Advance fictional craft projects through sketch, ink and finished stages; undo the last transition. | @brajesh31-dev/atelier-project-stages@0.1.0 (GitHub verified) |
| Workshop | ![Existing Drawer Labels illustration](drawer-labels/assets/drawer-labels.webp) [Drawer Labels](drawer-labels/) | Allocate fictional drawing tools to unique labeled drawers and release a drawer when needed. | @brajesh31-dev/atelier-drawer-labels@0.1.0 (GitHub verified) |
| Workshop | ![Existing Atelier Note illustration](atelier-note/assets/atelier-note.webp) [Atelier Note](atelier-note/) | Generic fictional recipient/body/sender preview, no actual sending or export. | @brajesh31-dev/atelier-atelier-note@0.1.0 (GitHub verified) |
| Workshop | ![Existing Workshop Timetable illustration](workshop-timetable/assets/workshop-timetable.webp) [Workshop Timetable](workshop-timetable/) | Book fictional workshop spaces at fixed times, prevent duplicate reservations and remove sessions. | @brajesh31-dev/atelier-workshop-timetable@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Tile Layout illustration](tile-layout/assets/tile-layout.webp) [Tile Layout](tile-layout/) | Six decorative paper target slots with overwrite and snapshot Undo. | @brajesh31-dev/atelier-tile-layout@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Paper Maze illustration](paper-maze/assets/paper-maze.webp) [Paper Maze](paper-maze/) | Guide a decorative paper marker through a tiny fictional maze, avoid blocked cells and count successful moves. | @brajesh31-dev/atelier-paper-maze@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Shape Turn illustration](shape-turn/assets/shape-turn.webp) [Shape Turn](shape-turn/) | Rotate colorful geometric paper tiles to align all arrows upwards, track progress, and reset. | @brajesh31-dev/atelier-shape-turn@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Flower Match illustration](flower-match/assets/flower-match.webp) [Flower Match](flower-match/) | Reveal two decorative flower cards, match four pairs and hide unmatched cards. | @brajesh31-dev/atelier-flower-match@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Star Chart illustration](star-chart/assets/star-chart.webp) [Star Chart](star-chart/) | Connect decorative stars on a fictional star chart; prevent duplicate lines and undo the last connection. Pure decorative graphics only, no actual orientation, navigation or targeting. | @brajesh31-dev/atelier-star-chart@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Story Sequence illustration](story-sequence/assets/story-sequence.webp) [Story Sequence](story-sequence/) | Reorder a fictional art-making story from four mixed-up picture-caption cards and check the completed sequence. | @brajesh31-dev/atelier-story-sequence@0.1.0 (GitHub verified) |

## Worked chapter recipes

Expected synthetic native actions from actual source/test logic, not a newly observed browser pass. No actual files exported, communications, bookings, personal record processing or sound generation in this audit.

### Design Stamps

**Try:** Select second illustrated design via Enter, place in empty slot2, activate occupied slot1, Undo.

**Expected:** 2/4 PLACED; cards swap between two slots, focus follows newly placed card; Undo restores first.

**Model boundary:** Unique selected design moves from prior slot or swaps; new selection replaces occupied slot, same slot no-op. Cloned history; named JS/fixed atlas held. See [source page](design-stamps/index.html), [runtime](design-stamps/design-stamps.js) and [style](design-stamps/design-stamps.css).

### Ink Tray

**Try:** Add default swatch, choose Ochre and Add, Remove.

**Expected:** Second slot Ochre; 1/8 SWATCHES after removal.

**Model boundary:** Eight-slot array append and pop; repeat allowed, occupied count bounded, clear resets. Digital swatches only. See [source page](ink-tray/index.html), [runtime](ink-tray/ink-tray.js) and [style](ink-tray/ink-tray.css).

### Ink Blend

**Try:** Set black and white, ratio50 then100.

**Expected:** #808080 then #ffffff in readonly hex field.

**Model boundary:** Channel interpolation rounds integers; readonly value for manual copy, no clipboard API, no physical ink chemistry. See [source page](ink-blend/index.html), [runtime](ink-blend/ink-blend.js) and [style](ink-blend/ink-blend.css).

### Border Drawing

**Try:** Set count6 then diamond motif.

**Expected:** 20 text motifs, first diamond.

**Model boundary:** Border top/bottom and side positions avoid repeated corners; purely decorative paper geometry. See [source page](border-drawing/index.html), [runtime](border-drawing/border-drawing.js) and [style](border-drawing/border-drawing.css).

### Paper Strip

**Try:** Set virtual length53 and strip10.

**Expected:** 5 strips · 3 left.

**Model boundary:** Integer quotient/remainder and proportional preview, not physical cutting guidance. See [source page](paper-strip/index.html), [runtime](paper-strip/paper-strip.js) and [style](paper-strip/paper-strip.css).

### Stamp Library

**Try:** Sort shape count then search Star.

**Expected:** Diamond first, then 1 DESIGNS.

**Model boundary:** Fixed text catalog filtering then sort, decorative motifs only no actual stamp credentials. See [source page](stamp-library/index.html), [runtime](stamp-library/stamp-library.js) and [style](stamp-library/stamp-library.css).

### Cloth Swatches

**Try:** Set stripe width20 and direction45.

**Expected:** 20 PX STRIPES and CSS includes 45deg.

**Model boundary:** Digital CSS pattern only, no actual textile manufacture. See [source page](cloth-swatches/index.html), [runtime](cloth-swatches/cloth-swatches.js) and [style](cloth-swatches/cloth-swatches.css).

### Star Rosette

**Try:** Set twelve decorative points.

**Expected:** 24 polygon vertices, 12 POINTS.

**Model boundary:** Alternating inner/outer vertices in ornament, not hardware or measurements. See [source page](star-rosette/index.html), [runtime](star-rosette/star-rosette.js) and [style](star-rosette/star-rosette.css).

### Flower Repeat

**Try:** Set rows5 then columns6.

**Expected:** 20 spans first, then 30 FLOWERS.

**Model boundary:** Grid product and identical decorative motifs; no plant care or actual goods. See [source page](flower-repeat/index.html), [runtime](flower-repeat/flower-repeat.js) and [style](flower-repeat/flower-repeat.css).

### Window Mosaic

**Try:** Paint Pane1 with mirror enabled; Undo.

**Expected:** 2 COLORED then 0 COLORED.

**Model boundary:** Paired cell mirror and full-array snapshot, decorative only. See [source page](window-mosaic/index.html), [runtime](window-mosaic/window-mosaic.js) and [style](window-mosaic/window-mosaic.css).

### Compass Art

**Try:** Select five circles and twelve radial strokes.

**Expected:** Five circle nodes and twelve line nodes.

**Model boundary:** Purely ornamental concentric shapes, not actual compass, orientation, navigation, targeting or engineering. See [source page](compass-art/index.html), [runtime](compass-art/compass-art.js) and [style](compass-art/compass-art.css).

### Paper Petals

**Try:** Set ten petals and uncheck alternating fill.

**Expected:** Ten paths; second fill #8eb09e.

**Model boundary:** Decorative geometry/alternation, not actual fabrication. See [source page](paper-petals/index.html), [runtime](paper-petals/paper-petals.js) and [style](paper-petals/paper-petals.css).

### Tapestry Grid

**Try:** Toggle Stitch1 and Stitch6, Reset.

**Expected:** Rows: 1 / 1 / 0 / 0 / 0 · Columns starts 2; 0 STITCHES after Reset.

**Model boundary:** Five by five local Boolean toggles; row/column counts, not textile manufacturing. See [source page](tapestry-grid/index.html), [runtime](tapestry-grid/tapestry-grid.js) and [style](tapestry-grid/tapestry-grid.css).

### Lesson Cards

**Try:** Move Ink palette down, Complete Paper borders.

**Expected:** Paper borders first, then 1/4 COMPLETE.

**Model boundary:** Completion travels with record through reorder; Reset restores original order and clears flags, no actual lessons. See [source page](lesson-cards/index.html), [runtime](lesson-cards/lesson-cards.js) and [style](lesson-cards/lesson-cards.css).

### Supply Ledger

**Try:** Add initial toy points, try50 and Add, Undo.

**Expected:** 48 points remaining; insufficient warning; 60 points remaining.

**Model boundary:** Artificial point allowance and accepted-entry undo, not real spending, finance or procurement. See [source page](supply-ledger/index.html), [runtime](supply-ledger/supply-ledger.js) and [style](supply-ledger/supply-ledger.css).

### Project Stages

**Try:** Advance Flower page twice then Undo.

**Expected:** 2/4 FINISHED then 1/4 FINISHED.

**Model boundary:** Three fictional task stages; snapshot undo, no actual project/record. See [source page](project-stages/index.html), [runtime](project-stages/project-stages.js) and [style](project-stages/project-stages.css).

### Drawer Labels

**Try:** Place selected tool in Drawer1 then Drawer2; release occupied1.

**Expected:** Duplicate warning, then 0/6 USED.

**Model boundary:** Unique model item and occupied click release; fictional storage labels, not physical security. See [source page](drawer-labels/index.html), [runtime](drawer-labels/drawer-labels.js) and [style](drawer-labels/drawer-labels.css).

### Atelier Note

**Try:** Enter neutral recipient Reader.

**Expected:** Dear Reader, preview.

**Model boundary:** Generic host recipient/body/sender text, optional local file definition only; no actual communication or export. See [source page](atelier-note/index.html), [runtime](atelier-note/atelier-note.js) and [style](atelier-note/atelier-note.css).

### Workshop Timetable

**Try:** Reserve default fictional slot twice then remove it.

**Expected:** Already reserved warning; 0 SESSIONS.

**Model boundary:** Exact room/time key, no duration overlap or actual reservations. See [source page](workshop-timetable/index.html), [runtime](workshop-timetable/workshop-timetable.js) and [style](workshop-timetable/workshop-timetable.css).

### Tile Layout

**Try:** Paint Tile1 default then star in Tile2, Undo.

**Expected:** 1/6 CORRECT, then 2/6 then 1/6 CORRECT.

**Model boundary:** Six visible target slots, not four; each selected tile overwrites, cloned undo. See [source page](tile-layout/index.html), [runtime](tile-layout/tile-layout.js) and [style](tile-layout/tile-layout.css).

### Paper Maze

**Try:** Attempt one valid paper-puzzle move then blocked move.

**Expected:** 1 moves unchanged for blocked action.

**Model boundary:** Fixed 4×4 local marker puzzle, only valid moves increment; arrival not terminal lock. No actual navigation or targeting. See [source page](paper-maze/index.html), [runtime](paper-maze/paper-maze.js) and [style](paper-maze/paper-maze.css).

### Shape Turn

**Try:** Activate one almost-aligned decorative arrow tile then Reset.

**Expected:** 1/6 ALIGNED then 0/6 ALIGNED.

**Model boundary:** Quarter-turn puzzle, matching upward reference, not real directional guidance. See [source page](shape-turn/index.html), [runtime](shape-turn/shape-turn.js) and [style](shape-turn/shape-turn.css).

### Flower Match

**Try:** Reveal Flower card1 and6 then Reset.

**Expected:** 1/4 MATCHED then 0/4 MATCHED.

**Model boundary:** Fixed decorative pairs, mismatch Hide, no gambling or real flower guidance. See [source page](flower-match/index.html), [runtime](flower-match/flower-match.js) and [style](flower-match/flower-match.css).

### Star Chart

**Try:** Connect same symbolic pair twice then Undo.

**Expected:** One line only, then zero.

**Model boundary:** Undirected pair uniqueness, same-node rejection; arbitrary paper points, not astronomy, guidance or navigation. See [source page](star-chart/index.html), [runtime](star-chart/star-chart.js) and [style](star-chart/star-chart.css).

### Story Sequence

**Try:** Check initial, Up Sketch then Up Color, Check.

**Expected:** TRY AGAIN then CORRECT.

**Model boundary:** Adjacent moves and explicit check fixed invented sequence, not actual work process or copied story. See [source page](story-sequence/index.html), [runtime](story-sequence/story-sequence.js) and [style](story-sequence/story-sequence.css).

## Architecture

The gallery selects an actual local document, rather than simulating a control. Each standalone chapter owns matching native HTML, JS IIFE, CSS and illustration. Selectors are document-local by design; do not combine multiple components with colliding IDs in one document. Each script receives genuine native input/change/click events and projects closure state into text, SVG or CSS. No shared backend, exported constructor, custom-element registration or documented custom event API.

```mermaid
flowchart TD
  A[Illustrated source gallery] --> B[Search and category]
  B --> C[Independent iframe]
  C --> D[Native labels and input handlers]
  D --> E[Fictional local state]
  E --> F[Text, CSS or decorative SVG]
  E --> G[Optional local file definition]
  H[Strict original-code archive] --> I[Actual installed JS and CSS]
  I --> J[Compatible isolated host document]
  J --> K[Exact response bytes and state evidence]
```

Strict consumers supply their own compatible labels, IDs, cleared visuals and local synthetic values before script executes. Existing authorized source markup/art can be test fixture outside archive, never package bytes. See [Architecture](docs/ARCHITECTURE.md), [Installation](docs/INSTALLATION.md).

## Strict distribution

Baseline 4a5b5df453b741182669342bd5923c78fac3d3ac. This audit establishes no historical release or registry availability; original manifest version is not publication. Private source guards are enabled for all 26 illustrated manifests while retaining their names and versions. Source archive verifier expects illustrated HTML/WebP, not strict original-code distribution proof.

Verified GitHub strict v0.1.0: 24 reviewed generic original JS/CSS pairs plus umbrella @brajesh31-dev/witch-hat-atelier-fan-ui; Design Stamps held source-only because of fixed artwork and named runtime. Atelier Note generic host values should be neutral. No rewriting to force eligibility. Three destination/scope forms (organization GitHub, personal npm, organization npm) contain 25 identities each, 75 offline-verified archive variants (50 npm forms and 25 GitHub form). Public npm staging deferred.

Strict packages omit HTML, all source or neutral replacement art, examples, new source-side types, named franchise values, media/audio/tools/dependencies. Allow exact original eligible scripts/styles, approved code-focused docs/license/metadata only.

For a verified release archive, install in isolated consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Review actual exports and independent source DOM API, supply compatible labeled neutral host markup and cleared artwork, and verify actual installed browser JS/CSS bytes, not source fallback. [Package inventory](docs/PACKAGES.md), [Release](docs/RELEASE.md).

## Verification and accessibility

Existing suite defines all 25 chapters at 930, 390 and 320 CSS pixels (75 cases), plus three gallery width cases. Image decode, initial horizontal overflow, native interaction assertions, console errors, small reduced-motion context. Original suite includes local file export cases; this documentation audit does not invoke them. In separately authorized test runtime:

    TEST_ONLY=ink-blend,tapestry-grid,tile-layout node tools/test-components.cjs

Source and archive/browser installed proof remain independent. Existing source offline archive verifier covers 26 art-bearing manifests; it is not strict code-only archive verification. Separate hosted verification and actual registry/release evidence are recorded below. See [Testing](docs/TESTING.md).

Native labels and focus-visible styles, text count/validation, keyboard controls and reduced motion require actual review. Rebuilt design cards, lesson rows, mosaic cells and puzzle controls may replace focused nodes; test after updates. Decorative geometry and toy point/count models are not real engineering, finance or navigation guidance. No certification. See [Accessibility](docs/ACCESSIBILITY.md).

## Governance

| Guide | Purpose |
|---|---|
| [Architecture](docs/ARCHITECTURE.md), [Installation](docs/INSTALLATION.md) | Native source and strict host |
| [Packages](docs/PACKAGES.md), [Release](docs/RELEASE.md) | Strict original-code and independent evidence |
| [Testing](docs/TESTING.md), [Accessibility](docs/ACCESSIBILITY.md) | Native state and remaining limits |
| [Security](SECURITY.md), [Privacy](PRIVACY.md) | Private reports and synthetic local data |
| [Design](DESIGN.md), [Notice](NOTICE.md), [License](LICENSE) | Rights and design |
| [Contributing](CONTRIBUTING.md), [Support](SUPPORT.md), [Conduct](CODE_OF_CONDUCT.md), [Changelog](CHANGELOG.md) | Meaningful maintenance |

No actual records, commerce, finances, health advice, reservations, communications, weapon engineering, navigation, targeting, music/audio or file export performed by this audit.

## Verified distribution

The [release inventory](docs/STAGING-INVENTORY.md) records 25 public GitHub package versions and named prereleases (24 controls plus umbrella) with 75 matching release attachments; 50 npm scope-specific archives are prepared offline, not submitted.

    npm install @brajesh31-dev/witch-hat-atelier-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

### Public versioned downloads

[Umbrella v0.1.0 archive](https://github.com/brajesh31-dev/witch-hat-atelier-fan-ui/releases/download/v0.1.0/brajesh31-dev-witch-hat-atelier-fan-ui-0.1.0.tgz) · [Ink Blend v0.1.0 archive](https://github.com/brajesh31-dev/witch-hat-atelier-fan-ui/releases/download/ink-blend-v0.1.0/brajesh31-dev-atelier-ink-blend-0.1.0.tgz). Both downloaded without authentication, matched their recorded SHA-256, and installed independently in clean offline consumers with scripts disabled. GitHub Packages may require registry authentication; use versioned release links rather than Latest for previews.
