export type WidgetSlug =
  | "spin-the-wheel"
  | "classroom-timer"
  | "dice-roller"
  | "classroom-noise-meter"
  | "bingo-card-generator"
  | "typing-speed-test"
  | "spacebar-clicker";

export interface WidgetSpec {
  slug: WidgetSlug;
  name: string;
  height: number;
  mic: boolean;
}

export declare const ORIGIN: string;
export declare const WIDGETS: readonly WidgetSpec[];
export declare function getWidgetUrl(slug: WidgetSlug, locale?: "en" | "ru"): string;
export declare function buildIframeHtml(
  slug: WidgetSlug,
  options?: { locale?: "en" | "ru"; height?: number },
): string;
