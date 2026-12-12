/**
 * Minimal ambient type declaration for the `page-flip` (StPageFlip) library,
 * which ships only a UMD/ESM bundle and no bundled TypeScript types. We declare
 * only the surface the Flipbook component actually uses.
 */
declare module "page-flip" {
  export interface PageFlipSettings {
    width: number;
    height: number;
    size?: "stretch" | "fixed";
    minWidth?: number;
    maxWidth?: number;
    minHeight?: number;
    maxHeight?: number;
    drawShadow?: boolean;
    flippingTime?: number;
    usePortrait?: boolean;
    startZIndex?: number;
    autoSize?: boolean;
    maxShadowOpacity?: number;
    showCover?: boolean;
    mobileScrollSupport?: boolean;
    useMouseEvents?: boolean;
    clickEventForward?: boolean;
    swipeDistance?: number;
    showPageCorners?: boolean;
    disableFlipByClick?: boolean;
  }

  export interface PageFlipEvent {
    data: number;
  }

  export class PageFlip {
    constructor(
      element: HTMLElement,
      settings: PageFlipSettings,
      pluginData?: Record<string, unknown>,
    );
    loadFromHTML(items: HTMLElement[]): void;
    loadFromImages(images: string[]): void;
    update(): void;
    destroy(): void;
    flipNext(corner?: string): void;
    flipPrev(corner?: string): void;
    turnToPage(pageNum: number): void;
    turnToNextPage(): void;
    turnToPrevPage(): void;
    getCurrentPageIndex(): number;
    getPageCount(): number;
    getBoundsRect(): { width: number; height: number; pageWidth: number; pageHeight: number };
    on(eventName: string, callback: (e: PageFlipEvent) => void): void;
    off(eventName: string, callback: (e: PageFlipEvent) => void): void;
  }

  const _default: { PageFlip: typeof PageFlip; Settings: unknown };
  export default _default;
}
