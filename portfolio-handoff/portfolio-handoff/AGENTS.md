# Portfolio website: implementation brief for coding agents

Audience: Claude Code, Codex, or any coding agent. This file is the source of truth for **look, motion and behaviour**. `reference/` is a working, pixel-faithful static implementation of the approved design. Reproduce it in the target stack; do not redesign it.

## 0. How to use this package

1. Open `reference/index.html`, `about.html`, `projects.html` in a browser. Compare with `reference/screenshots/*.png` (desktop 1440 and mobile 390, captured with reduced motion so every element is in its final state).
2. Read `reference/styles.css`: it holds tokens, base, every component class, all keyframes and the whole motion layer. It is the exact spec of what the design does.
3. Port to the project's framework (see section 10). Keep class names or map them 1:1 to components. Keep the CSS motion technique (section 6); do not replace it with a JS animation library.
4. Replace every `[bracketed]` placeholder with real content (section 9).
5. Run the acceptance checklist (section 11).

If the target stack is not specified, ask once; otherwise default to the stack already in the repo. The design is framework-agnostic (HTML + CSS + about 40 lines of vanilla JS).

## 1. Site map

| Page | File | Sections, in order |
|---|---|---|
| Home | `index.html` | Hero · marquee ticker · Approach (statement) · Stack diagram · Recent projects (4 rows) · Contact CTA · Footer |
| About | `about.html` | Page head · Profile (sticky portrait + bio) · Abilities (stack chips) · Story so far (experience) · Contact CTA · Footer |
| Projects | `projects.html` | Page head · Featured (2 large sticky cards) · Archive (filter + grid + "Show more") · Contact CTA · Footer |

Every page shares: sticky nav with scroll-progress bar, Contact CTA band (`#contact`), footer. Navigation is plain links between pages; the active link carries `aria-current="page"`.

## 2. Visual language

Concept: **illustrated "ink and paper" editorial** with Chinese motifs (bamboo, ink-wash mountains, moon, seal stamp, brush calligraphy), animated like a page that is being drawn. Inspired by anime/manga outline style (thick black outlines, hard offset shadows) and Chinese ink painting.

Hard rules:

- **Palette is neutral + one accent.** White, near-black ink `#09090B`, muted grey-green `#F3F5F4`, jade `#00755A`. No other hue. (Light jade `#5FD3B0` is decoration only: bamboo leaves, moon glow, hero light; never behind text.)
- **Outlines and shadows:** every interactive or card-like surface has a `3px solid #09090B` border and a **hard** offset shadow (`5px 5px 0 #09090B`, never blurred). Hover lifts (`translate(-3px,-3px)`, shadow grows); active presses (`translate(5px,5px)`, shadow 0).
- **No glass, no blur, no soft drop shadows, no gradient washes** (the only gradients are the hero's radial jade light, ink-wash mountains with low opacity, and masks for fades).
- Jade is used for: the one main action per view, active nav item, links, focus ring, highlight underline, hero light. Never as a full section background. Keep the UI 90-95% neutral.
- Decorative Chinese text uses `lang="zh-Hans"` and `aria-hidden="true"` unless it carries meaning. Content language of the site is English.
- Status is never colour alone (text or icon always accompanies).

## 3. Tokens

All in `tokens/design-tokens.css` (also at the top of `reference/styles.css`).

| Token | Value | Use |
|---|---|---|
| `--background` | `#FFFFFF` | page |
| `--foreground` | `#09090B` | text, outlines, shadows |
| `--secondary` | `#3F3F46` | secondary text, chip text |
| `--muted` | `#F3F5F4` | one alternate band per page, tiles |
| `--muted-foreground` | `#52525B` | paragraphs, captions, dates |
| `--border` | `#E4E4E7` | 1px list rules, big outlined decor text |
| `--border-strong` | `#71717A` | controls' borders (not used where ink outline is) |
| `--accent` | `#00755A` | see section 2 |
| `--accent-light` | `#5FD3B0` | decoration only |

Contrast: all text >= 4.5:1, reading text >= 7:1. White on `--accent` = 5.6:1. If you change a token, recheck foreground and muted-foreground on background and muted, accent on background and muted, white on accent.

Spacing/shape: container `max-width:1200px`, side padding `clamp(20px,5vw,64px)`; section padding 120-200px vertical on desktop; radii 10 (buttons, chips 8), 14-16 (tiles), 20 (project cards), 28 (stack panel); borders 2-3px ink.

Responsive type (all `clamp`): hero h1 `clamp(46px,9vw,132px)`; page h1 `clamp(44px,8vw,112px)`; h2 `clamp(34px,5vw,64px)`; statement `clamp(28px,4.4vw,60px)`; body 17-18px.

## 4. Typography

| Role | Font | Notes |
|---|---|---|
| Interface, headings, body | **Manrope** (variable 300-800) | headings 800, letter-spacing -0.03 to -0.05em, line-height ~1 |
| Technical accent | **JetBrains Mono** 400/500 | tags, dates, chips, chapter labels, counters |
| Decorative Chinese | **Ma Shan Zheng** (brush), fallback **Noto Serif SC** 900 | big outlined characters, vertical text, seal glyph |

Hero and page h1 are skewed with `transform:skewX(-6deg)` for a dynamic, manga-title feel. All fonts are open source (SIL OFL). **In production self-host them** (e.g. `@fontsource-variable/manrope`, `@fontsource/jetbrains-mono`, `@fontsource/ma-shan-zheng`, `@fontsource/noto-serif-sc`) with `font-display: swap`; the reference uses the Google Fonts CSS link only for convenience. Subset Noto Serif SC / Ma Shan Zheng to the characters used.

## 5. Components (class names are in `styles.css`)

- **Nav** (`.bar` + `.nl`): sticky, centered pill-less rounded bar (radius 16), ink border + hard shadow. Brand mark = jade square "T". Links `.nl` (min-height 44px); active = jade fill, white text; hover = ink fill, white text, tiny rotate. A "Contact" `.btn-main` at the end. Above it, `.prog`: 6px jade scroll-progress bar.
- **Buttons** `.btn-main` (jade, white text) and `.btn-ghost` (white, ink text). Min-height 52px, radius 12, ink border, hard shadow. One `.btn-main` per view area.
- **Tag** `.tag`: black skewed label with white mono uppercase text, used as section eyebrows: `01 // Approach`, `02 // Stack`, `03 // Chapters`.
- **Chip** `.chip`: white, 2px ink border, 3px hard shadow, mono 12px, alternating ±1.5deg rotation; hover straightens and lifts.
- **Highlight** `.hl`: jade underline (0.2em) under statement text; `.hit`: jade box with white text, rotated -2deg, ink border + shadow (used on "effortless." and "next chapter?").
- **Project row** `.row` (Home list): 4-column grid; on hover a jade fill sweeps in from the left (background-size transition) and text turns white; arrow slides right.
- **Featured card** `.pc`: white, 3px ink, 12px hard shadow, radius 20, slight alternating tilt (`--r` custom property), jade `.sticker` ("FEATURED 01") top-left, right column is a screenshot placeholder. Cards are `position:sticky` with incrementing `top` so they stack while scrolling.
- **Archive card** `.cc`: top strip `.ccs` (lattice + moon + Chinese chapter numeral), body with category (mono, jade), title, one-line description, tech chips. Hover lifts and tilts.
- **Filter chip** `.fchip` (real `<button>`, `aria-pressed`): active state `.on` jade fill. "Show N more / Show less" uses `.fchip` too.
- **Stack diagram** (Home): panel `border-radius:28` on muted with faint lattice; `.stk` grid of 5 columns (card, connector, card, connector, data column). Connectors `.cn` are dashed ink lines with arrow head and an animated jade "packet" dot. The data column `.dcol` has a vertical spine and `.dt` tiles with horizontal branches; two labelled groups ("Data", "External services"). Below 960px it stacks vertically with downward arrows.
- **Seal** `.seal`: 88px jade square, white brush character, double inner border, rotated -6deg, "stamps" in on load.
- **Marquee** (Home): black band rotated -1.6deg, white bold text with blossom separators, infinite horizontal scroll.
- **Contact CTA**: muted band, lattice fade, giant outlined "合作", headline with `.hit`, one `.btn-main` with the email.
- **Footer**: black, white mono text; Home footer also carries "Product names and logos are trademarks of their owners." (required whenever third-party logos appear).

Decorative building blocks (all `aria-hidden="true"`): bamboo stalks (inline SVG, jade fill + ink outline, nodes, light-jade leaves), falling leaves, moon (radial jade glow, ink ring, rotating dashed ring), ink-wash mountains (3 low-opacity SVG paths), clouds, plum-blossom sparkles, `.lattice` (CSS diamond window-lattice pattern), vertical brush text.

## 6. Motion spec

**Technique: CSS scroll-driven animations as progressive enhancement.** No animation library. Everything is inside `@media (prefers-reduced-motion: no-preference)`; scroll-driven rules are additionally inside `@supports (animation-timeline: view())`. Without support or with reduced motion, the page renders fully visible and static (this is what the screenshots show).

| Effect | Class | Trigger and technique | Range / timing |
|---|---|---|---|
| Reveal up | `.rv` | `animation: reveal linear backwards; animation-timeline: view()` (translateY 60px + skewY 3deg, fade) | `entry 0% entry 60%` |
| Reveal from left / right | `.rl` / `.rr` | `fromL` / `fromR` (translateX ±120px, skewX ±10deg, fade) | `entry 0% entry 65%` |
| Panel wipe | `.wp` | `clip-path` polygon expands left to right (portrait) | `entry 5% entry 75%` |
| Highlight underline | `.hl` | `background-size` 0 to 100% via `view()` | `entry 35% cover 42%` |
| Scroll progress | `.prog` | `scaleX(0 to 1)`, `animation-timeline: scroll()` | whole page |
| Hero parallax | `.p1` `.p2` `.p3`, `.hero-copy` | `scroll()` timeline: moon moves down 260px, clouds/others up, hero copy rises 90px and fades | `0px 900px` / `0px 640px` |
| Hero title slam | `.ln > span` | load animation `slam .9s` (translateY 115% to 0 with overshoot), 120ms stagger per line | on load |
| Pop / fade-in | `.pop`, `.fade-in` | load animations with delays .6s / .7s | on load |
| Seal stamp | `.stampin` | scale 2.6 to 1 with rotation, delay 1.1s | on load |
| Ambient loops | `.sway` (bamboo, 6-8s alternate), `.leaf` (falling leaves, 10-15s), `.cloud` (80-120s), `.spin` / `.spin-r` (rings), `.spk` (blossom twinkle 2.6s), `.bob`, `.cue` (scroll hint), `.mq` (marquee 28s), `.cn::after` (stack packet 2.4s) | infinite | |
| Card entrance | `.cc` | `cardin .5s` on mount (replays when the filter re-renders the grid) | |

Rules:

- Use `animation-fill-mode: backwards` (not `both`) on reveal classes so hover transforms work after the entry finishes.
- Animate only `transform`, `opacity`, `clip-path`, `background-size`. Never layout properties.
- Honour `prefers-reduced-motion`: no ambient loops, no parallax, no reveals. Keep a visible focus state.
- Browser support: `animation-timeline` works in Chromium and recent Safari; Firefox may lack it. The page degrades gracefully. **Optional** upgrade: add a tiny `IntersectionObserver` fallback that toggles an `.in` class for `.rv/.rl/.rr` when `CSS.supports('animation-timeline: view()')` is false. Do not add it for browsers that already support the CSS.
- Hover/press micro-interactions are CSS transitions of 120-300ms.

## 7. Behaviour (the only JS)

`reference/projects.js`: archive filter by category (All / Web / Backend / Tools) with live counts, 6 cards visible, "Show N more / Show less", `aria-live="polite"` project counter, re-render replays the card entrance. Data lives in a `PROJECTS` array; in the real site feed it from the project data source and keep the same UX. Everything else is static markup and CSS.

## 8. Accessibility requirements

- Semantic landmarks: `<nav aria-label="Main">`, one `<h1>` per page, ordered headings, `<footer>`.
- Real `<a>` / `<button>` elements; never click handlers on `div`. Visible focus ring: `outline: 3px solid var(--accent); outline-offset: 4px`.
- Touch targets >= 44px. Text contrast per section 3.
- Decorative SVG/emoji-free graphics: `aria-hidden="true"`; informative images have `alt`; screenshots placeholders have `role="img"` + `aria-label`.
- Logos next to their text name use `alt=""`; standalone badges (JS, .NET) have descriptive alt.
- Chinese text `lang="zh-Hans"`.
- Filters expose state with `aria-pressed`.

## 9. Content placeholders to replace

All `[bracketed]` text: city, hero sentence, project names and descriptions, screenshot placeholders (`[Screenshot]`, `[Portrait]`), bio paragraphs, experience rows, contact email (`[your@email.com]`, also wire a real `mailto:` or form to `#contact`). The tech lists, stack diagram and project categories are examples: confirm or edit. Ask the owner for the Chinese characters of their name if a personal seal is wanted (currently 竹 / 我 / 作 are decorative).

The stack diagram content is real: Frontend (HTML, CSS, Bootstrap, JavaScript, jQuery) to Backend (C#, ASP.NET MVC, Web API) to Data (Oracle, SQL Server, PostgreSQL) and External APIs.

**Logos:** `reference/assets/logos/*.png` are low-resolution crops from a screenshot. Replace them with the official SVG marks (JavaScript, .NET, Oracle, SQL Server, PostgreSQL), unmodified, untinted, at most 28px, and keep the trademark line in the footer.

## 10. Porting guidance

- **Tokens:** define the CSS custom properties once on `:root` (or the framework's theme layer; with Tailwind, map `colors.accent = 'var(--accent)'` etc. and keep arbitrary values for the hard shadows). Do not hard-code hex in components.
- **Components:** one per item in section 5 (Nav, Button, Tag, Chip, ProjectRow, FeaturedCard, ArchiveCard, FilterChips, StackDiagram, Seal, Marquee, ContactCta, Footer, BambooBackdrop). Pass content as props; keep decoration inside the components that own it.
- **Motion:** copy the keyframes and the `@media`/`@supports` block as global CSS; apply `.rv/.rl/.rr/.wp/.hl` via class names. Do not wrap in a JS animation library.
- **SSR frameworks (Next.js, Astro, ASP.NET MVC):** the CSS-only motion needs no hydration. The archive filter can be a small client component or progressive enhancement over server-rendered cards.
- **Performance:** inline-SVG bamboo is small; keep decorative layers `pointer-events:none` and out of the accessibility tree. Self-host and subset fonts. Images: provide width/height to avoid layout shift.
- Keep pages fluid down to 360px: grids use `repeat(auto-fit/auto-fill, minmax(min(100%, Npx), 1fr))`; the stack diagram collapses at 960px.

## 11. Acceptance checklist

- [ ] Each page matches `reference/screenshots/*.png` at 1440px and 390px (spacing, type scale, outlines, shadows).
- [ ] Only the palette in section 3 is used; no blur/glass, no soft shadows.
- [ ] All scroll and load animations from section 6 work in Chromium; with `prefers-reduced-motion: reduce` nothing moves and nothing is hidden.
- [ ] Nav active state, progress bar, sticky featured cards, marquee, stack connectors, filter + "Show more" all work.
- [ ] Keyboard: logical tab order, visible focus on every control, filters operable with Space/Enter.
- [ ] Lighthouse accessibility >= 95; no contrast failures; one `<h1>` per page.
- [ ] No horizontal scroll at 360px.
- [ ] Trademark line present wherever third-party logos appear.
- [ ] All placeholders replaced or explicitly listed as open.

## 12. Do not

- Do not introduce new colours, gradients, glassmorphism, rounded-everything iOS styling, or drop shadows with blur.
- Do not replace CSS scroll animation with GSAP/Framer Motion unless the repo already standardises on it and parity is verified.
- Do not tint, redraw or recolour third-party logos.
- Do not put text on `--accent-light`.
