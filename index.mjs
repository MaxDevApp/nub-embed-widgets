export const ORIGIN = "https://nub.games";

export const WIDGETS = [
  { slug: "spin-the-wheel", name: "Spin the Wheel", height: 640, mic: false },
  { slug: "classroom-timer", name: "Classroom & Pomodoro Timer", height: 540, mic: false },
  { slug: "dice-roller", name: "Dice Roller (D4-D20)", height: 560, mic: false },
  { slug: "classroom-noise-meter", name: "Classroom Noise Meter", height: 500, mic: true },
  { slug: "bingo-card-generator", name: "Bingo Card Generator", height: 680, mic: false },
  { slug: "typing-speed-test", name: "Typing Speed Test (WPM)", height: 560, mic: false },
  { slug: "spacebar-clicker", name: "Spacebar Speed Test", height: 580, mic: false },
];

/**
 * Return the direct zero-chrome embed URL (ready for Notion /embed, OBS Browser Source or iframe src).
 */
export function getWidgetUrl(slug, locale = "en") {
  const prefix = locale === "ru" ? "/embed/ru/tools/" : "/embed/tools/";
  return `${ORIGIN}${prefix}${slug}`;
}

/**
 * Return a clean, ready-to-paste HTML iframe snippet with optional attribution link.
 */
export function buildIframeHtml(slug, options = {}) {
  const widget = WIDGETS.find((w) => w.slug === slug);
  if (!widget) throw new Error(`Unknown widget slug: ${slug}`);
  const locale = options.locale === "ru" ? "ru" : "en";
  const height = Number(options.height) || widget.height;
  const src = getWidgetUrl(slug, locale);
  const canonical = `${ORIGIN}${locale === "ru" ? "/ru" : ""}/tools/${slug}`;
  const allow = widget.mic ? ' allow="microphone; clipboard-write"' : ' allow="clipboard-write"';
  const powered = locale === "ru" ? "Инструмент от Nub Games" : "Free tool by Nub Games";
  return [
    `<iframe src="${src}" width="100%" height="${height}" style="border:0;border-radius:16px;overflow:hidden" loading="lazy"${allow} title="${widget.name}"></iframe>`,
    `<p style="margin:6px 0 0;font:12px/1.4 system-ui,sans-serif"><a href="${canonical}" target="_blank" rel="noopener">${widget.name} - ${powered}</a></p>`,
  ].join("\n");
}
