# Agent notes

- Content lives in `src/data` and `src/config`; never hard-code practice facts in components.
- Use `type-*` classes for the type scale. Don't rename them to `text-*`: tailwind-merge (`cn`) would drop
  them when combined with a `text-<colour>` class.
- Headings get `text-ink` from base styles: on dark backgrounds, set `text-white` explicitly.
- Don't add WhatsApp, fees, awards, reviews or ratings until confirmed (see docs/LAUNCH-CHECKLIST.md).
- Images from earlier clients (the `neurocare-reference` folder in the source zip) must not be used.
- Read `node_modules/next/dist/docs/` before using unfamiliar Next 16 APIs.
