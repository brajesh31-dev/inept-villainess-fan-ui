/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#text": HTMLTextAreaElement;
  readonly "#size": HTMLInputElement;
  readonly "#line": HTMLInputElement;
  readonly "#proof": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
