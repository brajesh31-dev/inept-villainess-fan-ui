/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#ink": HTMLSelectElement;
  readonly "#mirror": HTMLInputElement;
  readonly "#grid": HTMLDivElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
