# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Purpose

This repository defines **Northwestern University brand skills** — structured guidance files used to instruct AI agents when designing user interfaces that conform to Northwestern's official brand identity. Skills cover visual design (typography, color, logos, lockups), tone (personality and voice), and UI component behavior with strict per-component rules.

## Repository Structure

Skills are organized by domain. Each skill is a standalone `.md` file that can be composed together or loaded individually depending on the design task at hand.

```
northwestern-brand-skills/
├── AGENTS.md
├── visual/
│   ├── color-skill.md         # Official color palette with hex, RGB, CMYK, and usage rules
│   ├── typography-skill.md    # Typefaces, scale, hierarchy, and pairing rules
│   ├── logo-skill.md          # University logo usage, clear space, misuse rules
│   └── lockups-skill.md       # School and department lockup specifications
├── voice/
│   └── personality-skill.md   # Brand personality, tone of voice, writing principles
└── components/
    ├── button-skill.md        # Button variants, states, hierarchy rules
    ├── accordion-skill.md     # Accordion behavior and styling rules
    ├── tabs-skill.md          # Tab component patterns and constraints
    ├── menus-skill.md         # Navigation and dropdown menu specifications
    └── image-slider-skill.md  # Carousel/slider behavior and layout rules
```

## Skill File Format

Each skill file follows a consistent structure:

1. **Overview** — what this element is and its role in the brand system
2. **Specifications** — exact values (colors, sizes, spacing, font names) an AI must use
3. **Rules** — explicit do/don't constraints; these are non-negotiable
4. **Examples** — annotated examples of correct and incorrect usage
5. **Accessibility** — WCAG requirements and contrast ratios where applicable

Specifications use exact values (not approximations) so an AI can generate production-ready code without guessing. Rules use direct language ("never", "always", "must") to eliminate ambiguity.

## Authoring Guidelines

- **Be prescriptive, not descriptive.** Skill files tell an AI what to do, not what Northwestern tends to do.
- **Include exact values.** Hex codes, px/rem sizes, font-weight numbers, line-height ratios — never vague terms like "large" or "dark purple".
- **Every rule needs a rationale.** Add a brief `> Why:` note after non-obvious rules so agents can apply the spirit of the rule in edge cases.
- **Component rules are strict.** The component files define behavior that must not be altered for aesthetic preference. Flag any deviation as a brand violation.
- **Use Northwestern's official terminology.** "Lockup" not "logo group", "Northwestern Purple" not "purple", "wildcat" mascot not "logo".

## Showcase Site

`site/` contains a Vite + React app that renders all defined brand skills visually. It uses the brand's own tokens to style itself.

```bash
cd site && npm run dev   # starts at http://localhost:5173
```

Token source of truth for the site lives in `site/src/tokens/colors.js` and `site/src/styles/tokens.css`. When a skill file value changes, update these files to match. Each skill area has a corresponding page under `site/src/pages/`.

## Brand Reference

Northwestern's official brand hub: https://www.northwestern.edu/brand/
