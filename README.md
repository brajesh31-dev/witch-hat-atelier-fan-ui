# Witch Hat Atelier – Unofficial Fan UI

25 independent functional fictional ink studio, decorative geometry, workshop and puzzle instruments. Inspired by [Witch Hat Atelier](https://tongari-anime.com/en/character/) winner of [Anime Trending Spring 2026 New Anime of the Season](https://www.animetrending.com/ata/seasonal/winners/spring-2026). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not clinical assessment or personal profiling; no external actions.

Open index.html in a browser using a local static server. Each component also works directly from its folder without a network or package dependencies.

## Components

- [Design Stamps](design-stamps/): Place four original illustrated apprentice design cards into a framed storybook page, move or swap cards and undo each composition change.
- [Ink Tray](ink-tray/): Allocate four fictional decorative ink swatches to an eight-slot tray; change selection, remove swatches and clear.
- [Ink Blend](ink-blend/): Blend two digital ink colors in adjustable proportions; preview the computed RGB color and copy its hexadecimal value.
- [Border Drawing](border-drawing/): Design a decorative parchment border with adjustable repeated motif, spacing and ink color.
- [Paper Strip](paper-strip/): Calculate decorative paper-strip lengths, total used and leftover from a virtual sheet length.
- [Stamp Library](stamp-library/): Search fictional decorative stamp designs by motif and sort them by name or shape count.
- [Cloth Swatches](cloth-swatches/): Compose a virtual textile swatch with adjustable plaid stripe width, color and orientation.
- [Star Rosette](star-rosette/): Draw a purely decorative symmetrical rosette with adjustable point count and radius.
- [Flower Repeat](flower-repeat/): Generate a decorative repeating flower motif in a grid with adjustable rows, columns and color.
- [Window Mosaic](window-mosaic/): Paint a decorative geometric window grid; optionally mirror a stroke and undo.
- [Compass Art](compass-art/): Draw purely decorative concentric circles and radial lines with an adjustable count and rotation.
- [Paper Petals](paper-petals/): Construct a purely decorative fold pattern from adjustable petal count and size.
- [Tapestry Grid](tapestry-grid/): Toggle individual tapestry stitch cells and compare the resulting row and column counts.
- [Lesson Cards](lesson-cards/): Reorder fictional atelier lesson cards with move controls, track completed lessons and restore the initial order.
- [Supply Ledger](supply-ledger/): Track fictional craft points against a 60-point allowance, reject excess spending and undo transactions.
- [Project Stages](project-stages/): Advance fictional craft projects through sketch, ink and finished stages; undo the last transition.
- [Drawer Labels](drawer-labels/): Allocate fictional drawing tools to unique labeled drawers and release a drawer when needed.
- [Atelier Note](atelier-note/): Compose a friendly fictional atelier note with live preview, and download it as plain text.
- [Workshop Timetable](workshop-timetable/): Book fictional workshop spaces at fixed times, prevent duplicate reservations and remove sessions.
- [Tile Layout](tile-layout/): Place four decorative paper tiles into a board, calculate the number matching a reference pattern and undo.
- [Paper Maze](paper-maze/): Guide a decorative paper marker through a tiny fictional maze, avoid blocked cells and count successful moves.
- [Shape Turn](shape-turn/): Rotate colorful geometric paper tiles to align all arrows upwards, track progress, and reset.
- [Flower Match](flower-match/): Reveal two decorative flower cards, match four pairs and hide unmatched cards.
- [Star Chart](star-chart/): Connect decorative stars on a fictional star chart; prevent duplicate lines and undo the last connection.
- [Story Sequence](story-sequence/): Reorder a fictional art-making story from four mixed-up picture-caption cards and check the completed sequence.

## Verification

Run `node tools/verify-all.cjs` with Playwright installed and `bash tools/verify-pack.sh` for clean offline local archive installations. No npm registry publication.
