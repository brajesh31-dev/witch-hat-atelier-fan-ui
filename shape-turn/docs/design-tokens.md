# Shape Turn: visual system and customization

[Stylesheet](../shape-turn.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Triangle glyphs with independent decorative rotation and explicit count, not physical mechanism.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Six independent fixed starting turns1,2,3,1,2,3. Click increments selected index modulo4; triangle CSS rotate(turn*90deg) and accessible angle label. Summary count zero-turn aligned. Restore resets fixed pattern. No actual instrument calibration or physical rotation.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
