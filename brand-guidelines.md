# Brand guidelines

Visual and editorial guidance for the public portfolio. Read this with `PROJECT.md` and `PROFILE.md`: they govern scope, personal information and copy. The approved visual reference is `AGENT_DESIGN.md` and `portfolio-handoff/portfolio-handoff/reference/`; the implemented styles are in `frontend/src/index.css` and `frontend/src/design.css`.

## Direction

**Illustrated ink and paper.** A white editorial canvas combines the strong outlines and hard shadows of manga with bamboo, mountains, a moon, brush lettering and seal-inspired details. The interface remains readable and functional without illustration or motion.

- Keep the page predominantly neutral, with jade as the single interface accent.
- Use solid ink outlines and hard offset shadows. Avoid glass, blur and soft shadows.
- Reserve gradients for the hero light, subtle ink-wash scenery and fade masks.
- Chinese characters are decorative unless explicitly described otherwise; do not present them as the owner's name. Ask the owner for the correct characters before creating a personal name seal.
- The site is in English. Use first person, plain language and concrete claims supported by `PROFILE.md` or the existing public CV data. Do not invent personal details or achievements. Preserve the current About copy unless the owner asks to change it.
- `jade-atlas` is an internal project name and does not appear on the public site.

## Owner's mark

The supplied logo kit is in `frontend/public/brand/logos/`. Use the jade mark on light backgrounds, the white variant on dark backgrounds, and the ink variant for one-colour use. Keep the artwork unchanged: do not recolour, outline, add shadows or rotate it. Allow clear space equal to one stalk width (about 11/64 of the mark) on every side, and use it at no less than 16px. See the kit's README for its complete usage notes and favicon assets.

## Colour

Use the semantic CSS tokens defined in `frontend/src/index.css` rather than adding component-specific colours.

| Role | Value | Use |
|---|---|---|
| Background | `#FFFFFF` | Page and surfaces |
| Foreground | `#09090B` | Text, outlines, hard shadows |
| Secondary | `#3F3F46` | Secondary text and chips |
| Muted | `#F3F5F4` | Alternate sections and tiles |
| Muted foreground | `#52525B` | Paragraphs, captions and dates |
| Border | `#E4E4E7` | Fine rules and outlined decoration |
| Strong border | `#71717A` | Controls that do not use an ink outline |
| Accent | `#00755A` | Primary actions, links, active navigation, focus and highlights |
| Accent light | `#5FD3B0` | Decoration only; never behind text |

Keep the interface roughly 90–95% neutral; jade is not a full-section background. Status must also have a text label or icon. Text contrast must be at least 4.5:1, and reading text at least 7:1. Recheck all text/background pairs when changing colours.

Third-party logos retain their official colours and proportions, at most 28px in the stack diagram. Include the trademark notice wherever they appear.

## Typography

- **Manrope**, self-hosted, is the interface and body face. Strong headings use weight 800 and tight tracking.
- **JetBrains Mono**, self-hosted, is used for dates, tags, chips, counters and technical labels.
- **Ma Shan Zheng**, self-hosted and subset to the characters in use, is used for decorative Chinese lettering. Keep its licence with the font; update the subset when adding characters.
- Use fluid sizes: the reference sets the hero title to `clamp(46px, 9vw, 132px)`, page titles to `clamp(44px, 8vw, 112px)`, and section headings to `clamp(34px, 5vw, 64px)`. Hero and page titles may lean with `skewX(-6deg)`.
- Keep body copy comfortable to read, links recognisable and long identifiers able to wrap. Decorative labels may use uppercase mono; ordinary copy stays natural and direct.

## Layout and components

- The main container is at most 1200px wide, with side padding `clamp(20px, 5vw, 64px)`. Sections use generous spacing and adapt to the viewport without horizontal scrolling.
- Navigation is a sticky, rounded ink-bordered bar with a hard shadow. Mark the current page with `aria-current="page"`; the contact action links to the shared contact section. A scroll progress indicator is a progressive enhancement.
- Main and secondary buttons have a 3px ink border, hard offset shadow and at least 52px height, with a compact navigation variant. Use jade for the main action and white for the secondary action. Hover lifts; press returns the shadow to the surface.
- Section tags are skewed black labels with white mono text. Skill chips are white with ink borders and small hard shadows. Highlights use a jade underline or a jade block with white text.
- Home contains the illustrated hero, marquee, introduction, stack diagram and recent project rows. The stack diagram connects frontend, backend, data and external services; it stacks on smaller screens.
- Projects contains two featured cards and a filterable archive. Use the existing GitHub snapshot as the project source; filters reflect available languages, and project links lead to the actual repositories. Featured project selection and richer card content remain to be decided.
- About retains the existing biography, skills, experience and CV/PDF. Its illustrated logo panel is a placeholder for a portrait, not a photograph of the owner.
- The shared contact band leads to the public email in `PROFILE.md`; the footer includes the owner's public links and applicable trademark notice.

## Motion

Use the approved CSS motion layer for the illustrated design: load entrances, ambient decoration, marquee, connector packets, scroll progress and scroll-driven reveals/parallax. Scroll-driven animation is progressive enhancement behind `@supports`; content must remain visible when unsupported. Animate transforms, opacity, clip paths and background size rather than layout properties. Use `backwards` fill for reveals so completed animations do not prevent hover transforms.

The About timeline draws a narrow ink stroke as each entry crosses the reading line and fills a jade seal beside its date. Reduced motion shows the complete stroke and seals. Route transitions use the View Transitions API.

Respect `prefers-reduced-motion`: show the final state immediately, stop ambient and entrance motion, and disable route animations. Focus remains visible and controls remain usable. Do not let animation block interaction.

## Accessibility and responsive checks

- Use semantic landmarks, one `h1` per page, ordered headings, real links and buttons, and a visible focus ring. Interactive targets should be at least 44×44px.
- Use `aria-pressed` for archive filters and announce updated counts politely. Do not rely on colour alone for state.
- Hide decorative illustrations from assistive technology; mark decorative Chinese text with `lang="zh-Hans"`. Give informative images appropriate alternative text. Logos next to their text names use empty alt text.
- Check desktop and mobile against the supplied screenshots, including 1440px and 390px, and ensure no horizontal scroll at 360px. Check keyboard navigation and reduced motion. Aim for Lighthouse accessibility of at least 95 and resolve contrast failures.

## Private area

The private area is a separate future project. Its design is not specified by this public-site redesign; do not assume public-page layouts or decorative treatments are suitable for administration.
