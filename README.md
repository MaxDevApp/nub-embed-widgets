# Nub Embed Widgets

Free, zero-login, zero-ad HTML5 classroom and streamer widgets ready to embed in **Notion**, **Google Sites**, **WordPress**, **Canvas / Moodle LMS**, and **OBS Studio**.

Interactive builder and live preview: https://nub.games/tools/embed

## Available Widgets (EN & RU)

| Widget | Live Embed URL (EN) | Recommended Height | Best For |
|---|---|---:|---|
| **Spin the Wheel** | https://nub.games/embed/tools/spin-the-wheel | `640px` | Classroom random picker, giveaways, stream dares |
| **Classroom & Pomodoro Timer** | https://nub.games/embed/tools/classroom-timer | `540px` | Whiteboards, exams, workshops, focus sessions |
| **Dice Roller (D4-D20)** | https://nub.games/embed/tools/dice-roller | `560px` | Math lessons, tabletop RPGs, Notion dashboards |
| **Classroom Noise Meter** | https://nub.games/embed/tools/classroom-noise-meter | `500px` | Study halls, classrooms (local mic only, never uploaded) |
| **Bingo Card Generator** | https://nub.games/embed/tools/bingo-card-generator | `680px` | Printable & playable custom lesson / holiday bingo |
| **Typing Speed Test (WPM)** | https://nub.games/embed/tools/typing-speed-test | `560px` | Coding bootcamps, school IT labs |
| **Spacebar Speed Test** | https://nub.games/embed/tools/spacebar-clicker | `580px` | Gaming blogs, break challenges |

Russian embeds use `/embed/ru/tools/<slug>` (for example: https://nub.games/embed/ru/tools/spin-the-wheel).

## Quick Copy-Paste HTML (Spin the Wheel)

```html
<iframe
  src="https://nub.games/embed/tools/spin-the-wheel"
  width="100%"
  height="640"
  style="border:0;border-radius:16px;overflow:hidden"
  loading="lazy"
  allow="clipboard-write"
  title="Spin the Wheel"
></iframe>
<p style="margin:6px 0 0;font:12px/1.4 system-ui,sans-serif">
  <a href="https://nub.games/tools/spin-the-wheel" target="_blank" rel="noopener">
    Spin the Wheel - Free tool by Nub Games
  </a>
</p>
```

## Using in Notion, Google Sites & OBS

- **Notion:** Type `/embed` and paste any direct URL from the table above.
- **Google Sites / WordPress:** Insert an HTML Embed block and paste the `<iframe>` snippet.
- **OBS Studio:** Add a `Browser` source, set URL to the widget embed link and width/height to `800x600`.

## JavaScript Helper Usage

```js
import { getWidgetUrl, buildIframeHtml } from "@nubgames/embed-widgets";

console.log(getWidgetUrl("spin-the-wheel", "en"));
console.log(buildIframeHtml("classroom-timer", { height: 540 }));
```

## Privacy & Zero-Ad Guarantee

- Zero ad banners, zero pop-ups, zero login gates inside `/embed/tools/*`.
- Audio processing in `classroom-noise-meter` runs strictly locally via Web Audio API; microphone audio never leaves the browser.

## License

MIT - see [LICENSE](./LICENSE). Full catalog of 23 browser tools and 10,000+ free HTML5 games at https://nub.games/tools and https://nub.games.
