# Typography

## Overview

Typography is a primary brand tool at Northwestern. The type system distinguishes between **display** (headlines, subheads) and **text** (body copy, captions, data) roles, and uses different typefaces for each. The licensed print fonts have free web-approved substitutes — using the correct web substitute is mandatory; never approximate with a system font or unlicensed face.

This skill focuses on **web and digital** contexts. Print-specific guidance is noted where it differs.

---

## Web Typefaces

### Poppins — Display / Headlines
The web substitute for Campton (print). Use for all headlines and subheads on the web.

| Property | Value |
|----------|-------|
| Source | Google Fonts — free for web and print |
| Load via | `https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap` |
| CSS family | `'Poppins', sans-serif` |
| Print equivalent | Campton (licensed, not for web) |
| Minimum size | `1.375rem` (≈22px) — do not use Poppins below this threshold |

**Recommended weights:**
- `600` (SemiBold) — subheads, labels, navigation
- `700` (Bold) — primary headlines, hero text

**Rules:**
- Never use Poppins for body copy or captions.
- Never use Poppins below `1.375rem` — at smaller sizes it loses its brand presence and legibility suffers.
- Do not use weights below 400 or italic variants for headlines — Northwestern's type voice is clean and direct.

---

### Noto Serif — Body / Long-form Text
The web substitute for Periódico Text (print). Use for body copy, article text, and any longer content at smaller sizes.

| Property | Value |
|----------|-------|
| Source | Google Fonts — free for web and print |
| Load via | `https://fonts.googleapis.com/css2?family=Noto+Serif:wght@400;700&display=swap` |
| CSS family | `'Noto Serif', serif` |
| Print equivalent | Periódico Text (licensed, not for web) |
| Size range | `0.875rem`–`1.125rem` (14px–18px) for body; may be used larger in editorial layouts |

**Recommended weights:**
- `400` (Regular) — all body copy
- `700` (Bold) — inline emphasis, pull quotes

**Rules:**
- Never use Noto Serif for primary headlines or navigation.
- Italic is permitted for inline emphasis and blockquotes only.

---

### Akkurat Pro — Typographic Workhorse
A highly legible sans-serif suitable for headlines, body copy, captions, and data display. Licensed for web but **centrally hosted only** — self-hosting is not permitted.

| Property | Value |
|----------|-------|
| Source | Northwestern central host only |
| CSS family | `'Akkurat Pro', 'IBM Plex Sans', sans-serif` |
| Desktop substitute | IBM Plex Sans (Google Font) |
| Licensed for | Web (centrally hosted), print |
| Not licensed for | Mobile applications, self-hosted web |
| Size range | `0.3125rem`–`1.1875rem` (5px–19px) |

**Rules:**
- Never self-host Akkurat Pro — only use via Northwestern's centrally hosted CDN.
- When Akkurat Pro is unavailable, fall back to `'IBM Plex Sans'` then system sans-serif.
- Mobile applications must not use Akkurat Pro under any circumstances.

> **Why:** The license restricts distribution. Self-hosting constitutes a license violation.

---

## Combined Font Loading (Web)

Load both primary web fonts together in `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,700;1,400&family=Poppins:wght@600;700&display=swap" rel="stylesheet">
```

---

## Web Type Scale

Base font size: `16px` (1rem). All scale values below are for web/digital use.

| Role | Typeface | Size | Weight | Line-height |
|------|----------|------|--------|-------------|
| Display / Hero | Poppins | `3rem` (48px) | 700 | 1.1 |
| H1 | Poppins | `2.25rem` (36px) | 700 | 1.15 |
| H2 | Poppins | `1.75rem` (28px) | 600 | 1.2 |
| H3 | Poppins | `1.375rem` (22px) | 600 | 1.25 |
| Body Large | Noto Serif | `1.125rem` (18px) | 400 | 1.7 |
| Body | Noto Serif | `1rem` (16px) | 400 | 1.65 |
| Body Small | Noto Serif | `0.9375rem` (15px) | 400 | 1.65 |
| Caption / Label | Poppins | `0.75rem` (12px) | 600 | 1.4 |
| Data / UI Text | Akkurat Pro | `0.875rem` (14px) | 400 | 1.5 |

> ⚠ The type scale above establishes sensible web defaults derived from the print guidance (17pt minimum for display faces ≈ 1.375rem). Official pixel values for the web scale have not been specified by Northwestern's brand team — confirm before production use.

---

## Hierarchy Rules

- **One display typeface per page section.** Do not mix Poppins and Akkurat Pro in the same headline context.
- **H1 must always be Poppins** in web contexts. It is the primary brand signal on any page.
- **Do not skip heading levels** (e.g. H1 → H3) — hierarchy must be sequential for accessibility and brand consistency.
- **Heading color is Northwestern Purple (`#4E2A84`)** unless the heading appears on a dark/purple background, in which case use white.
- **Body text color is Rich Black 80% (`#342F2E`).**
- **Captions and labels use Poppins at `0.75rem`**, not Noto Serif — captions are a display-adjacent role, not body copy.

---

## What Not to Use

| Font | Reason |
|------|--------|
| Campton | Licensed for print only — not permitted on web |
| Periódico Text | Licensed for print only — not permitted on web |
| Periódico Display | Licensed for print only — not permitted on web |
| System fonts (Arial, Helvetica, Georgia, etc.) | Not part of the Northwestern type system — use approved substitutes |
| Any unlicensed web font | Brand violation and potential license violation |

---

## Accessibility

- Minimum body text size: `0.875rem` (14px) — nothing smaller in running copy.
- Line-height for body copy must be at minimum `1.5` — `1.65` is preferred.
- Maximum line length (measure): `72ch` — beyond this, reading fatigue increases.
- Do not use font-weight below `400` for any text that conveys information.
- Do not rely on italic or weight alone to convey meaning — always pair with a label or icon.
