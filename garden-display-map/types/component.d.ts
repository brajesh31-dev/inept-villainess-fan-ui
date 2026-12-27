/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#display": HTMLSelectElement;
  readonly "#garden": HTMLDivElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
