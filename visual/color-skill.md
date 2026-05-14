# Color

## Overview

Color is one of Northwestern's most recognizable brand assets. **Northwestern Purple is the dominant signal** — it anchors every digital experience and should be the first brand color a user perceives. All other colors in the palette exist to support, not compete with, purple.

White space is not the absence of color — it is a primary design decision. The predominant color in most layouts must be white. Generous white space is a Northwestern brand value and should be treated with the same intentionality as any color in the palette.

---

## The Purple Scale

Northwestern Purple (Purple 100) is the university's signature color. The full purple scale runs from **Purple 160** (darkest) to **Purple 10** (lightest). Do not use any purple darker than 160 or lighter than 10 — anything outside this range loses its connection to Northwestern Purple.

### Purple 100 — Northwestern Purple *(primary)*

| Property | Value |
|----------|-------|
| Hex | `#4E2A84` ✦ official |
| RGB | `78, 42, 132` |
| CMYK (coated) | `85, 100, 0, 15` |
| CMYK (uncoated) | `87, 90, 0, 12` |

> Northwestern Purple is a **custom ink color** — it cannot be referenced by a Pantone number. Print vendors must use approved physical color swatches for accuracy.

**Digital usage:** primary buttons, key headings, navigation bars, active states, links on light backgrounds, dominant brand moments, hero backgrounds.

---

### Full Purple Scale

Hex values marked ✦ are officially specified by Northwestern. All others are derived from the official RGB values and are accurate equivalents for digital use.

#### Tints (lighter than Purple 100)

| Name | Hex | RGB | Suggested digital use |
|------|-----|-----|-----------------------|
| Purple 10 | `#E4E0EE` ✦ | `228, 224, 238` | Subtle background tints, hover states, disabled fills |
| Purple 20 | `#CCC4DF` | `204, 196, 223` | Light fills, selected state backgrounds |
| Purple 30 | `#B6ACD1` ✦ | `182, 172, 209` | Dividers, decorative accents, progress indicators |
| Purple 40 | `#A495C3` | `164, 149, 195` | Supporting accents, tags, badges |
| Purple 50 | `#9380B6` | `147, 128, 182` | Secondary labels, icon fills on light backgrounds |
| Purple 60 | `#836EAA` ✦ | `131, 110, 170` | Secondary headings, supporting UI elements |
| Purple 70 | `#765DA0` | `118, 93, 160` | Mid-weight accents |
| Purple 80 | `#684C96` | `104, 76, 150` | Supporting brand elements, secondary buttons |
| Purple 90 | `#5B3B8D` ⚠ | `91, 59, ~141` | Near-primary elements, hover states on Purple 100 |
| **Purple 100** | **`#4E2A84`** ✦ | **`78, 42, 132`** | **Primary — Northwestern Purple** |

> ⚠ **Purple 90 documentation error:** The official brand docs list Purple 90 RGB as `91, 59, 14`. The blue channel value of `14` is clearly a typographical error — interpolating between Purple 80 (`104, 76, 150`) and Purple 100 (`78, 42, 132`) puts the blue channel at approximately `141`. The hex `#5B3B8D` is derived from the corrected RGB. Verify against a physical swatch before print use.

#### Shades (darker than Purple 100)

| Name | Hex | RGB | Suggested digital use |
|------|-----|-----|-----------------------|
| Purple 110 | `#482476` | `72, 36, 118` | Dark accent elements, pressed states |
| Purple 120 | `#401F68` ✦ | `64, 31, 104` | Dark backgrounds, reversed-out sections |
| Purple 130 | `#38175A` | `56, 23, 90` | Deep brand moments |
| Purple 140 | `#30104E` | `48, 16, 78` | Very dark backgrounds |
| Purple 150 | `#260841` | `38, 8, 65` | Near-black purple |
| Purple 160 | `#1D0235` | `29, 2, 53` | Darkest allowed — use sparingly |

---

## Rich Black & Gray Scale

Rich Black is a warm-toned black (CMYK: `50, 50, 50, 100`) used for text and UI neutrals. It is **not** pure black — never substitute `#000000`.

> **Body text rule:** Rich Black and its tints must be used in place of process black in **all** instances *except* body text set smaller than 12pt. For text below 12pt, use process black and its tints to ensure legibility at small sizes.

### Full Rich Black Scale

Hex values marked ✦ are officially specified. Missing values are noted — do not approximate.

| Name | Hex | RGB | Suggested digital use |
|------|-----|-----|-----------------------|
| Rich Black | `#000000` | `0, 0, 0` | CMYK: `50, 50, 50, 100` — print use only; not used in digital |
| Rich Black 90% | `#1A1817` ◆ | `26, 24, 23` | Deep UI surfaces, near-black text contexts |
| **Rich Black 80%** | **`#342F2E`** ✦ | **`52, 47, 46`** | **Primary UI text, headings, icon fills, borders** |
| Rich Black 70% | `#484342` ◆ | `72, 67, 66` | Strong secondary text, dark icon fills |
| Rich Black 60% | `#5D5857` ◆ | `93, 88, 87` | Supporting text, subdued labels |
| Rich Black 50% | `#716C6B` ✦ | `113, 108, 107` | Secondary text, captions, placeholder text |
| Rich Black 40% | `#8A8585` ◆ | `138, 133, 133` | Muted labels, inactive states |
| Rich Black 30% | `#A29F9E` ◆ | `162, 159, 158` | Subtle text, light borders |
| Rich Black 20% | `#BBB8B8` ✦ | `187, 184, 184` | Disabled states, subtle dividers |
| Rich Black 10% | `#D8D6D6` ✦ | `216, 214, 214` | Hairline borders, background rules, input outlines |

✦ Officially specified by Northwestern &nbsp;&nbsp; ◆ Derived by piecewise linear interpolation between official anchor values — verify against physical swatches before print use.

---

## White & White Space

White (`#FFFFFF`) is the **predominant color** in all Northwestern digital layouts. It is not a neutral default — it is an active design material.

> "Rather than viewing white space as a blank area, see it as a pause. Don't rush to fill up a page — white space helps to focus attention on what is there." — Northwestern Brand Guidelines

**Rules:**
- The majority of any layout's surface area must be white.
- Never fill white space with decorative elements to avoid the appearance of emptiness. If a space feels empty, the solution is better content hierarchy — not more content.
- White space amplifies the impact of Northwestern Purple. A purple element surrounded by white space carries more authority than the same element in a dense layout.
- Crowded layouts are a brand violation.

### Off-White — Digital Only

| Property | Value |
|----------|-------|
| Hex | `#F0F0F0` |
| Usage context | Digital only — not part of the print brand palette |

A near-white surface color for articles, cards, and panels that need to visually separate from a white page background without introducing color.

**Rules:**
- Use sparingly — the default surface is always white.
- Never use as a primary page background; only for inset content regions (article bodies, info panels, content cards).
- Do not use as a substitute for white space. If a panel uses `#F0F0F0`, the layout around it still requires generous white space.
- Never pair `#F0F0F0` with Rich Black 10% (`#D8D6D6`) or 20% (`#BBB8B8`) in adjacent regions — the contrast difference is imperceptible and creates a muddy appearance.

---

## Secondary Color Palette

Northwestern's color system is monochromatic at its core. Secondary colors exist only for situations that require differentiation — charts, graphs, callout buttons, and similar contexts. They must be used **rarely and sparingly**. Under no circumstances should any secondary color become the predominant color for a school, center, institute, or department.

Northwestern Purple must always remain the dominant brand color. Secondary colors support; they never lead.

### Brights

| Color | PMS | Hex | RGB | CMYK |
|-------|-----|-----|-----|------|
| Green | 360 | `#58B947` | `88, 185, 71` | `68, 0, 100, 0` |
| Aqua | 318 | `#7FCECD` | `127, 206, 205` | `48, 0, 22, 0` |
| Blue | 279 | `#5091CD` | `80, 145, 205` | `68, 34, 0, 0` |
| Yellow-Green | 394 | `#EDE93B` | `237, 233, 59` | `10, 0, 89, 0` |
| Yellow | 7548 | `#FFC520` | `255, 197, 32` | `0, 23, 95, 0` |
| Red-Orange | 7625 | `#EF553F` | `239, 85, 63` | `1, 82, 80, 0` |

### Darks

| Color | PMS | Hex | RGB | CMYK |
|-------|-----|-----|-----|------|
| Dark Green | 7725 | `#008656` | `0, 134, 86` | `87, 24, 83, 9` |
| Dark Aqua | 314 | `#007FA4` | `0, 127, 164` | `86, 39, 23, 1` |
| Dark Blue | 294 | `#0D2D6C` | `13, 45, 108` | `100, 85, 5, 36` |
| Dark Yellow | 611 | `#D9C826` | `217, 200, 38` | `18, 14, 100, 0` |
| Dark Orange | 7571 | `#CA7C1B` | `202, 124, 27` | `0, 48, 97, 21` |
| Dark Red-Orange | 1595 | `#D85820` | `216, 88, 32` | `2, 77, 100, 9` |

### Rules

- Secondary colors must never be the dominant color in any layout, page, or section.
- Each bright has a corresponding dark — when pairing secondary colors, use a bright with its dark counterpart for consistency.
- Best uses: data visualization series, chart legends, differentiating items in graphs, callout buttons in digital applications.
- Never use a secondary color for primary navigation, page backgrounds, or primary headings.
- Never use secondary colors for body text — none are guaranteed to meet WCAG AA contrast on white.
- Always include Northwestern Purple in any composition that uses secondary colors to maintain brand context.

---

## Accessibility (WCAG 2.1)

A separate web-accessibility skill provides full WCAG 2.1 guidance. This section defines color-specific contrast requirements and approved combinations within the Northwestern palette.

### Requirements

| Text type | Minimum (AA) | Enhanced (AAA) |
|-----------|-------------|----------------|
| Normal text (< 18pt / < 14pt bold) | 4.5:1 | 7:1 |
| Large text (≥ 18pt / ≥ 14pt bold) | 3:1 | 4.5:1 |
| UI components & graphical elements | 3:1 | — |

### Primary Palette — Approved Combinations

| Foreground | Background | Ratio | Level | Use |
|------------|------------|-------|-------|-----|
| `#4E2A84` | `#FFFFFF` | 10.5:1 | AAA | Headings, links, primary text on white |
| `#FFFFFF` | `#4E2A84` | 10.5:1 | AAA | Reversed text, buttons, hero overlays |
| `#342F2E` | `#FFFFFF` | 13.2:1 | AAA | Body text on white |
| `#342F2E` | `#F0F0F0` | 12.3:1 | AAA | Body text on Offwhite panels |
| `#4E2A84` | `#F0F0F0` | 9.8:1 | AAA | Headings on Offwhite panels |
| `#FFFFFF` | `#342F2E` | 13.2:1 | AAA | Reversed text on dark surfaces |

### Gray Scale — Text Use by Tint

| Tint | Hex | Ratio on White | Text use |
|------|-----|---------------|----------|
| Rich Black 80% | `#342F2E` | 13.2:1 | ✅ All text sizes |
| Rich Black 70% | `#484342` | 10.0:1 | ✅ All text sizes |
| Rich Black 60% | `#5D5857` | 7.5:1 | ✅ All text sizes |
| Rich Black 50% | `#716C6B` | 5.2:1 | ✅ All text sizes |
| Rich Black 40% | `#8A8585` | 3.7:1 | ⚠ Large text only |
| Rich Black 30% | `#A29F9E` | 2.7:1 | ❌ Decorative only |
| Rich Black 20% | `#BBB8B8` | 1.8:1 | ❌ Decorative only |
| Rich Black 10% | `#D8D6D6` | 1.3:1 | ❌ Decorative only |

### Purple Scale — Text Use by Tint

| Tint | Hex | Ratio on White | Text use |
|------|-----|---------------|----------|
| Purple 100 | `#4E2A84` | 10.5:1 | ✅ All text sizes |
| Purple 90 | `#5B3B8D` | 8.6:1 | ✅ All text sizes |
| Purple 80 | `#684C96` | 7.0:1 | ✅ All text sizes |
| Purple 70 | `#765DA0` | 5.8:1 | ✅ All text sizes |
| Purple 60 | `#836EAA` | 4.7:1 | ✅ All text sizes |
| Purple 50 | `#9380B6` | 3.8:1 | ⚠ Large text only |
| Purple 40 | `#A495C3` | 3.1:1 | ⚠ Large text / UI components only |
| Purple 30 | `#B6ACD1` | 2.5:1 | ❌ Decorative only |
| Purple 20 | `#CCC4DF` | 1.8:1 | ❌ Decorative only |
| Purple 10 | `#E4E0EE` | 1.2:1 | ❌ Decorative only |

### Secondary Colors — Text Eligibility

Most secondary colors do not meet contrast requirements for text use on white. Treat all secondary colors as decorative or UI-element fills, and always verify before use as text.

| Color | Hex | Ratio on White | Text use |
|-------|-----|---------------|----------|
| Dark Blue | `#0D2D6C` | 12.8:1 | ✅ All text sizes |
| Dark Green | `#008656` | 5.1:1 | ✅ All text sizes |
| Dark Aqua | `#007FA4` | 4.6:1 | ✅ All text sizes |
| Dark Red-Orange | `#D85820` | 3.7:1 | ⚠ Large text only |
| Blue | `#5091CD` | 3.4:1 | ⚠ Large text only |
| Dark Orange | `#CA7C1B` | 3.2:1 | ⚠ Large text only |
| Dark Yellow | `#D9C826` | 1.9:1 | ❌ Decorative only |
| Green | `#58B947` | 2.7:1 | ❌ Decorative only |
| Red-Orange | `#EF553F` | 3.0:1 | ⚠ Large text only (verify) |
| Aqua | `#7FCECD` | 1.8:1 | ❌ Decorative only |
| Yellow | `#FFC520` | 1.4:1 | ❌ Decorative only |
| Yellow-Green | `#EDE93B` | 1.3:1 | ❌ Decorative only |

### Rules

- All contrast ratios above are calculated values — verify programmatically before implementation using a WCAG-compliant contrast checker.
- Never rely on color alone to convey meaning — always pair with a text label, icon, or pattern.
- Rich Black 40% and below must never be used for normal-size body text.
- Purple 50% and below must never be used for normal-size body text.
- Secondary bright colors must never be used as text color.
- Decorative-only colors (❌) may be used for borders, fills, backgrounds, and illustration — never for text or icons that convey meaning.

---

## Rules Summary

| Rule | Rationale |
|------|-----------|
| Northwestern Purple (`#4E2A84`) is always the dominant brand color | It is the university's primary identifier |
| Never use `#000000` pure black in digital UI | Rich Black 80% (`#342F2E`) is the correct dark neutral |
| White must be the predominant surface in every layout | Brand guideline: white space is a pause, not a gap to fill |
| Do not use purples outside the 10–160 scale | Anything outside loses connection to Northwestern Purple |
| Do not approximate missing Rich Black tint values | Use the nearest documented tint or get official values |
| Secondary colors never lead; they support | Purple must remain visually dominant in every composition |
| All text/background pairs must pass WCAG AA minimum | Legal and ethical baseline for digital accessibility |
