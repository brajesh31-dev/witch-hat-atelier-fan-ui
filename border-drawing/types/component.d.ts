/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#motif": HTMLSelectElement;
  readonly "#count": HTMLInputElement;
  readonly "#color": HTMLSelectElement;
  readonly "#border-art": SVGSVGElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
