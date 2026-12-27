/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#ink": HTMLSelectElement;
  readonly "#mirror": HTMLInputElement;
  readonly "#window": HTMLDivElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
