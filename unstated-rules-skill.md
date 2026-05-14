# Unstated Rules

## Overview

This skill captures design decisions that are consistent with Northwestern's brand values but are not explicitly documented in the official brand guidelines. These rules have been developed through direct experience applying the brand system — they represent the spirit of the brand as much as the letter.

These rules carry the same weight as official guidelines when making design decisions.

---

## Typography

### Body Font Declaration

Set the body font with a single CSS shorthand:

```css
body {
  font: 62.5%/1.7em "Akkurat Pro Regular", Arial, sans-serif;
}
```

**Rules:**
- Always use the `font` shorthand — not separate `font-size`, `line-height`, and `font-family` declarations.
- The value `62.5%` sets the inherited body text to 10px (62.5% of the browser's 16px default), which makes rem-to-px mental arithmetic trivial: 1rem = 10px, so 1.6rem = 16px, 2.4rem = 24px, 3.6rem = 36px.
- The `1.7em` line-height applies to all body-inherited text.
- Font stack: `"Akkurat Pro Regular"` first, fall back to `Arial`, then `sans-serif`. No web fallback is needed in the shorthand — components that load IBM Plex Sans use it explicitly via `var(--font-data)`.

> **Why:** The 62.5% base is a foundational convenience. Rather than calculating that 22px is `1.375rem` (÷ 16), you work with a 10px base — 22px is simply `2.2rem`. Every sizing decision in the system becomes a direct multiple of 10, which makes the type scale readable as plain numbers in the source.

---

### Load Fonts from the Northwestern CDN

All three typefaces are available directly from Northwestern's central CDN at `common.northwestern.edu/v8/css/fonts/`. Use `<link rel="preload">` in `<head>` for each font file to ensure zero layout shift and fast paint on Northwestern-hosted properties.

```html
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/Poppins-Light.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/Poppins-Bold.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/Poppins-ExtraBold.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/Poppins-ExtraLight.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/AkkuratProLight.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/AkkuratProRegular.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/AkkuratProBold.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/noto-serif-v16-latin-italic.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/noto-serif-v16-latin-700italic.woff" as="font" type="font/woff" crossorigin="anonymous">
```

**Rules:**
- Always use `rel="preload"` — not `rel="stylesheet"` — for individual font files. The CDN's main stylesheet handles the `@font-face` declarations; these tags are performance hints only.
- Include `crossorigin="anonymous"` on every preload link — fonts are CORS-gated and the request will fail silently without it.
- Use `type="font/woff"` to help the browser skip the request if the format isn't supported.
- For projects outside Northwestern infrastructure (third-party vendors, external contractors), use the Google Fonts fallback stack — IBM Plex Sans for Akkurat Pro, Poppins and Noto Serif directly.

> **Why:** The CDN loads the actual licensed fonts — including Akkurat Pro, which is not available on Google Fonts. Preloading prevents the flash of unstyled text and ensures the correct faces are in place before first paint, which matters on Northwestern's flagship properties.

---

### Always Use Type Scale Tokens

Every `font-size` in the system must reference a `--type-*` CSS custom property. Never hardcode an arbitrary value. If no existing token fits the role, define a new token rather than using a one-off value.

| Token | Value |
|---|---|
| `--type-display` | 3rem · 48px |
| `--type-h1` | 2.25rem · 36px |
| `--type-h2` | 1.75rem · 28px |
| `--type-h3` | 1.375rem · 22px |
| `--type-body-lg` | 1.3125rem · 21px |
| `--type-body` | 1.1875rem · 19px |
| `--type-body-sm` | 1.0625rem · 17px |
| `--type-caption` | 0.75rem · 12px |
| `--type-data` | 0.875rem · 14px |

**Rules:**
- Use `var(--type-*)` for every `font-size` declaration. No raw values.
- Proportional `em` values are acceptable only when intentional scaling relative to parent is the goal (e.g. `code { font-size: 0.875em }` inside running text).
- If a new role requires a size not in the scale, add the token to `tokens.css` and document its role.

> **Why:** Arbitrary font sizes fragment the visual rhythm and make the type scale unauditable. Token-based sizing means every decision is intentional, consistent, and readable at a glance rather than a collection of scattered magic numbers.

---

## Visual

### Border Radius

Use border radius sparingly. Northwestern's visual identity is grounded in structure and formality — heavy rounding undermines the brand's authoritative character.

| Context | Border Radius |
|---------|--------------|
| Cards, panels, tables, containers, layout sections | None (0px) |
| Inline badges, tags, code snippets | 3–6px maximum — aids legibility, use with restraint |
| Small icon-based UI controls (play/pause, toggles, icon buttons) | Fully rounded / pill permitted |
| Headers, hero sections, navigation bars, images | Never rounded |

**Rules:**
- Default to sharp corners (0px) for all structural and content elements.
- Small utility radius (3–6px) is acceptable only for inline UI elements where softened edges aid differentiation — badges, tags, chips.
- Fully rounded or pill shapes are reserved exclusively for small, compact interactive controls: icon buttons, play/pause buttons, toggle switches.
- Never apply prominent rounding to anything that occupies significant layout space.

> **Why:** Northwestern's design language reflects the character of a research university — precise, considered, and formal. Excessive rounding signals consumer-product aesthetics that conflict with the brand's institutional authority.

---

### Element Sizing

UI elements — badges, chips, swatches, labels, and interactive controls — should be sized generously. Padding inside elements is whitespace too. Cramped elements undermine the brand's confident, open character.

**Rules:**
- Badges and chips should have enough padding to breathe — never tight against the text inside them.
- Color specimen blocks (swatches) should be wide enough to read as a considered color presentation, not a tiny sample.
- When in doubt, give an element more room rather than less.
- Internal whitespace (padding) is as important as external whitespace (margins and gaps between elements).

> **Why:** Generous sizing communicates institutional confidence. Small, cramped UI elements feel utilitarian and low-quality — inconsistent with Northwestern's brand presence.

---

### Borders

Use borders sparingly around elements. Cards, panels, tables, and containers should not rely on a border to define their presence — white space, background differentiation, and typographic hierarchy do that work.

| Context | Border |
|---------|--------|
| Cards, panels, content containers | None — use spacing and background |
| Table row separators | 1px hairline — functional for scan-ability |
| Structural page dividers (hr, section breaks) | 1px hairline — functional |
| Accent / active state indicators | Permitted — e.g. left-border on active items |
| Color specimen blocks (swatches) | Minimal inset only — functional, defines specimen boundary |

**Rules:**
- Do not use a border to "box in" a card or panel — if the content needs a container, rely on background color, spacing, and hierarchy instead.
- Table row borders are acceptable because they serve a functional reading purpose — they are not decorative.
- A left-border accent (e.g. 3px purple) to indicate active or highlighted state is permitted.
- Never use a dashed or decorative border as a stylistic element.

> **Why:** Borders as decoration add visual noise and fragment the layout. Northwestern's brand values open, generous white space — borders work against that.

---

### Body Text Font

Most body text in Northwestern web interfaces uses Akkurat Pro regular, not Noto Serif. Noto Serif is the web substitute for Periódico Text — a print editorial face — and should only be used when the content is genuinely editorial in nature.

| Content Type | Font |
|---|---|
| UI copy, descriptions, documentation, labels, navigation | Akkurat Pro regular |
| News articles, blog posts, long-form editorial content | Noto Serif regular |
| Headlines and subheads in either context | Poppins — always |

**Rules:**
- Default to Akkurat Pro regular for all body and UI text in web interfaces.
- Use Noto Serif only when the content type is explicitly editorial: news, blogs, features, and long-form articles.
- Headlines remain Poppins regardless of context — this rule only governs body copy.

> **Why:** The official brand docs position Noto Serif as the body substitute for Periódico Text — a print editorial face. In practice, most Northwestern web interfaces are UI-driven, not editorial. Akkurat Pro reads more naturally at UI scale and carries the right functional tone for documentation, descriptions, and interface copy.
