# Flower Match: visual system and customization

[Stylesheet](../flower-match.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Decorative pattern cards with indexed names, visible glyph and explicit disabled state.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Eight fixed paper motifs. Opening first disables it; correct pair moves both to done, mismatch disables all until Hide unmatched. Hide available after one reveal too. Restart clears shown/done, fixed order. No actual memory assessment.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
