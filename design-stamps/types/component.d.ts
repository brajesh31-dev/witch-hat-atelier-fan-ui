/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#palette": HTMLDivElement;
  readonly "#page": HTMLDivElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
