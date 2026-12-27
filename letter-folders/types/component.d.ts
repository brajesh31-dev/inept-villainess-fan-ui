/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#name": HTMLInputElement;
  readonly "#folder": HTMLSelectElement;
  readonly "#add": HTMLButtonElement;
  readonly "#view": HTMLSelectElement;
  readonly "#letters": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
