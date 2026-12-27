/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#palette": HTMLSelectElement;
  readonly "#count": HTMLInputElement;
  readonly "#lanterns": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
