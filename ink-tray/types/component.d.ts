/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#ink": HTMLSelectElement;
  readonly "#add": HTMLButtonElement;
  readonly "#remove": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#tray": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
