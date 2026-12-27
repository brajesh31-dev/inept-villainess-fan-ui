/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#pages": HTMLInputElement;
  readonly "#copies": HTMLInputElement;
  readonly "#duplex": HTMLInputElement;
  readonly "#sheets": HTMLParagraphElement;
  readonly "#detail": HTMLDivElement;
  readonly "#status": HTMLParagraphElement;
}
