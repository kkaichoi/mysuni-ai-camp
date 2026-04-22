# Wanted Design System

A design system extracted from the **Wanted Design System (Community)** Figma library, published by [Wanted](https://www.wanted.co.kr/) — a Korean career platform and its sub-products (Wanted, Wanted Gigs, Wanted Space, Wanted Agent, Wanted LaaS). The source library is licensed CC BY 4.0.

## Source

- **Figma file:** `Wanted Design System (Community).fig` — 25 pages, 36 top-level frames, ~101k nodes.
- **Extracted from Figma directly** using mounted .fig virtual filesystem. The Figma library is the single source of truth; this repo is a designer-runnable recreation.
- No codebase was provided.

## What is Wanted?

Wanted is a Korea-based career/talent platform whose sub-products include:
- **Wanted** — core job-search / career marketplace
- **Wanted Gigs** — freelance / contract work
- **Wanted Space** — shared workspace / community
- **Wanted Agent** — AI agent for talent workflows
- **Wanted LaaS** — "Lab as a Service" recruiting platform for companies
- **Wanted OneID** — unified sign-on across the suite

The design system is published openly (CC BY 4.0) as a resource for designers and developers, not as a public-facing brand site.

## How this folder is organized

| Path | What's in it |
|---|---|
| `README.md` | This file — overview, content fundamentals, visual foundations, iconography |
| `SKILL.md` | Agent Skill front-matter so this folder can be used as a Claude Code skill |
| `colors_and_type.css` | CSS variables for the semantic color system, type scale, spacing, radii |
| `fonts/` | Webfont files (self-hosted Pretendard) + fallback notes |
| `assets/logos/` | Brand logotypes + symbol marks as SVG (Wanted, Gigs, Space, Agent) |
| `assets/icons/` | 65+ icons as SVG (24×24, `currentColor`-friendly) |
| `preview/` | Small HTML cards rendering each design-system concept for the Design System tab |
| `ui_kits/wanted/` | JSX + index.html recreation of a Wanted-style product surface |
| `ui_kits/wanted/` → `README.md` | Which components are covered, what's placeholder |

## Content fundamentals

The library is bilingual (Korean + English), with Korean as the primary voice. Copy is **concise, friendly, and practical**, leaning informational rather than marketing.

**Tone**
- Calm, matter-of-fact. Not playful, not corporate. Explains rather than sells.
- Korean copy uses polite formal endings (`-습니다 / -합니다`). English copy is sentence-case, declarative: "We believe that open source is essential…"
- Second person is rare; the designer usually speaks as "we" or describes the object itself.

**Casing and punctuation**
- English labels are **sentence case** ("Looking Forward", "Before Use", "Table of Contents", "In conclusion"). Not Title Case.
- Component names use `camelCase` tokens (e.g. `chevronRightTight`, `circleCheckFill`) — designers and devs share one vocabulary.
- Period is dropped from short UI strings; included in body paragraphs.

**Emoji** — none. The system relies on its icon set, not emoji.

**Specific examples**
- Section title: "Before Use" → body: "Install the fonts used in the Wanted Design System below to enable text editing: Pretendard JP, Wanted Sans."
- Closing: "We believe that open source is essential in making our work environment richer and more productive."
- Principle entry: "컴포넌트 이름 규칙을 통일합니다." ("We standardize component naming rules.") — short, imperative, first-person-plural in Korean.

## Visual foundations

**Color vibe** — Neutral and Korean-clean. Heavy reliance on near-black (`#000`, `#17171A`, `#1B1C1E`) on pure white, with a single strong primary blue (`#0066FF`). Accent palette includes a deliberate purple (`#9747FF`), red (`#FF4242`), green (`#00BF40`), teal (`#0098B2`). Grays are a 12-step scale rooted at `#70737C`. Most UI pixels are black-or-white; color appears sparingly on primary actions, status, and brand accents.

**Type** — Two families:
- **Pretendard JP** — primary UI typeface (Regular, Medium, SemiBold, Bold, ExtraBold). Used for 99% of body, labels, navigation.
- **Wanted Sans** — custom display/logo typeface. Used for hero headlines and brand moments.
- **SF Mono / Roboto Mono** — code tokens, spec labels.
- Base body is 16px Medium. Display sizes top out around 72px Bold/SemiBold. Line-height is tight (1.33–1.5). Letter-spacing is negative on display (−0.024 to −0.027em) and slightly positive on body (+0.006em).

**Spacing** — A dense 4-based scale: `0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64, 96, 128`. Interior padding on large cards/sections is commonly 64 or 128; component padding is 8/12/16.

**Corner radii** — `0, 4, 8, 12, 16, 20, 24, 32, 60, 9999`. Big cards use 32 or 60; input fields use 8–12; buttons use 8 (Medium) / 12 (Large); chips use 9999 (full-round). Avatars, status dots, and toggles use 9999.

**Borders** — Hairline. The stock border is `1px solid rgba(112,115,124,0.22)` on white, dropping to `0.16` for assistive/disabled. Borders are preferred over shadows for structural separation.

**Shadows** — Restrained. Two families:
- Elevation (card lift): `0 1px 2px rgba(23,23,23,0.06), 0 4px 12px rgba(23,23,23,0.07)`.
- Overlay (menus, modals): `0 8px 24px rgba(23,23,23,0.10), 0 2px 6px rgba(0,0,0,0.08)`.
- Heavy drop shadows and neon glows are not part of the vocabulary.

**Backgrounds** — Mostly flat. Backgrounds are `#FFF` (default), `#F7F7F8` (subtle), `#F4F4F5` (alternative). Dark theme inverts to `#17171A / #1B1C1E / #2E2F33`. No gradients by default. Full-bleed photography is used only in marketing-style hero units and appears warm, slightly grainy, desaturated (people-in-office vibe); rendered with slight shadow overlay from below for readability.

**Illustrations / imagery** — Real photography over illustration. When illustrations exist they are flat, 2-tone, with geometric shapes.

**Animation** — Conservative. Transitions are 150–200ms with a cubic-bezier `(0.4, 0, 0.2, 1)` (Material-style ease-out). Fades and small 2–4px position shifts dominate; no bounces, no large spring motions. Hover is an opacity/tint shift (not a scale). Skeleton loaders pulse at ~1.5s.

**Hover states** — Subtle.
- Primary solid buttons: darken ~6% (mix toward black).
- Outlined/assistive: background goes to a 6–8% tint of the label color.
- Text links: text color shifts from Neutral → Primary, sometimes underline appears.

**Pressed/active states** — A slight further darken (~10%) and zero scale change. No "squish" shrink.

**Focus** — 2px solid blue outline (`#0066FF`) with 2px offset on interactive surfaces (accessibility-forward).

**Transparency & blur** — Used on sticky top-nav "chrome" — white at ~80% with `backdrop-filter: blur(12px)`. Android mode uses opaque `rgba(255,255,255,1)` per the Transparent role convention.

**Cards** — Flat white fill, 1px hairline border OR light elevation shadow (not both), 16–32 radius, 16–24 inner padding. Zero border is a common pattern for "Elevated" vs border for "Outlined".

**Layout rules**
- Fixed 1280px marketing content width inside 1536px page; 1408px section cards (64 padding inside).
- Desktop gutter 48–96px; mobile is 16px.
- Grid: 12-column desktop, 4-column mobile.
- Top nav is always 64px tall; bottom tab bar (mobile) is 56–60px.

## Iconography

- Icons are **custom SVG**, 24×24 viewBox, single-path monochrome, drawn on a 2px-stroke grid with rounded joins. Most icons have two variants: outlined (`Fill=False`) and filled (`Fill=True`). Chevrons/arrows also expose `Thick` (bold stroke) and `Small` (smaller visual weight).
- Naming is `camelCase` (`circleCheck`, `bubblePlusFill`, `chevronRightTight`).
- Copied from Figma into `assets/icons/` as individual SVGs using `fill="currentColor"`-compatible shapes — color them with CSS `color:` on the parent.
- Some icons (check, search, play, moreHorizontal, arrows, chevrons) are stored as inline SVG paths in the Figma pseudocode rather than external files. When missing from `assets/icons/`, pull the path from `/1-Theme/components/Name<Icon>/Name<Icon>.jsx` in the Figma VFS, or use a Lucide-compatible substitute at the same stroke weight.
- **Emoji — never.** The brand does not use emoji.
- **Unicode glyphs — rarely.** Chevrons and checkmarks always use the icon set, not `›` or `✓`.
- Social logos (Apple / Facebook / Instagram / LinkedIn / YouTube / Naver Blog) ship with the kit and are used at 20–24px in auth flows and footers.

## Flagged substitutions

- **Fonts:** the original library expects **Pretendard JP** and **Wanted Sans**. Neither font file was delivered in the Figma package. This repo links Pretendard via CDN and falls back to system sans for Wanted Sans. If you have the actual Wanted Sans webfont, drop it into `fonts/` and update `@font-face` in `colors_and_type.css`.
- **Some icons** (search, play, check, arrows, chevrons, more-horizontal) had no external `Normal.svg` in the Figma export — their paths are inline in the Figma JSX. The kit references Lucide-equivalent shapes from CDN where missing; flag: swap for the exact Wanted paths when you need pixel parity.

## Caveats

- No codebase was provided; all components were reverse-engineered from the Figma pseudocode. Some visual polish (exact shadow stops, motion timings) is approximate.
- The system is bilingual KR/EN; English strings in this repo are lifted from the library's own English labels. Korean body copy is preserved verbatim where present.
- The Figma library flags two component categories: **Design Only** (for design use only) and **Resource** (not used directly). The UI kit sticks to normal components.
