# Drawer Labels: visual system and customization

[Stylesheet](../drawer-labels.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Paper drawer label grid with explicit empty/occupied text and aria state.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Six blank slots, selected tool from four symbolic labels. Empty click assigns only if tool absent elsewhere; occupied click clears regardless of selected tool. Summary used slots; clear empties all. No actual inventory, tool storage or workshop guidance.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
