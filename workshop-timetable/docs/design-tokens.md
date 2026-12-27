# Workshop Timetable: visual system and customization

[Stylesheet](../workshop-timetable.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Folio cards with title and mock desk/time text, no actual booking or availability indicator.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Local list of fictional text labels, desk categories and fixed time strings. Trim nonempty name; reject duplicate desk/time pair, independent of name. Store insertion order, display sorted copy by time; remove object identity. Summary count. No actual desk reservation, timetable service, communications or booking.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
