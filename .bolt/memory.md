# Project memory

## Product intent & audience

- "Sound & Vision – The Bowie Archive": premium, cinematic interactive David Bowie digital museum covering 1947–2016, now at Version 2.
- Sections: homepage, career timeline, discography, eras/personas, tour archive, film career, personal memories, favourites, historical articles, official media embeds, interactive quiz.
- Audience: Bowie fans and general visitors; unaffiliated fan tribute with footer disclaimer.
- Deployed as a static site to GitHub Pages, must run entirely free.

## Brand personality & voice

- Cinematic, archive-like, premium; a "digital museum" feel rather than a generic music landing page.
- Encyclopedic but engaging; quiz explanations add storytelling.

## Visual design & UX direction

- Era-themed identity: six named era palettes/motifs — Ziggy Stardust, Aladdin Sane, Thin White Duke, Berlin Years, Let's Dance, Blackstar — used across cards and theming.
- Homepage hero uses original hand-built animated SVG artwork (stardust halo circle, abstract profile with Ziggy forehead ring, Aladdin Sane lightning bolt gradient, Blackstar, Let's Dance neon arc, Berlin Wall horizon bars) — not stock concert imagery.
- Homepage has a prominent chronological era gallery: six era cards in distinct colours with ghosted era motifs, connected by a chronological spine line, linking to the eras page. Dense, museum-wall layout; minimal empty space.
- Hero kicker text: "David Bowie | 1947–2016" (avoid "Est." style wording).
- Header/nav: 80px tall, 14px medium-weight links, brighter idle (stone-300) with white hover, visible amber active state (amber-300 on amber-500/15); mobile menu 16px medium in stone-200. Prioritise large, high-contrast navigation.
- Typography system unchanged: Cormorant Garamond / Inter / IBM Plex Mono.
- Timeline: category filters (Life/Music/Film/Tours/Milestones), clickable year rail, vertical timeline.
- Discography: modal detail views (tracklists, chart positions, era theming); singles shelf with play buttons.
- Watch/Listen page: official YouTube embeds only; fully responsive.

## Decisions, constraints & rationale

- Stack: React + TypeScript + Vite (per `.bolt/prompt`: Tailwind, lucide-react, `@/` alias only).
- All content in structured data files under `src/data/` (one file per topic), including a new era showcase themes file for V2 homepage gallery.
- Custom lightweight hash-based router (no router dependency).
- Static-only architecture: no database, paid services, API keys, or unnecessary dependencies.
- Legal/media policy: only legally permitted images; music/video exclusively via official YouTube embeds; V2 hero replaced stock concert crowd with original SVG artwork.
- Statistics must be defensible: unverifiable figures (e.g. record sales) replaced with verifiable ones (26 studio albums, 9 eras/personas, UK/US number ones, 2016 Rock & Roll Hall of Fame induction), each with a clarifying note line.
- Prefer targeted incremental improvements over rebuilds to conserve tokens; preserve all existing pages/content and GitHub Pages deployment config.
- Repository `goldsouq007/bowie-sound-and-vision`; Vite base path set to `/bowie-sound-and-vision/`; deploy workflow reads repo name dynamically — only the Vite base path needs updating on renames. GitHub Pages deploy via GitHub Actions (`dist/` output).
- Note: GitHub sync happens through Bolt's own project syncing, not manual git commands from the workspace.

## Open questions & assumptions

- Rights-cleared Bowie-era imagery still awaited; original SVG artwork currently serves as the licensed-safe visual composition.
- Quiz has 15 questions; discography ~30 albums — may need user review for completeness/accuracy.
- Assumes user has enabled GitHub Actions Pages on the repo; deployment of V2 not yet visually verified.
- Era palettes/motifs defined for six showcase eras; extending theming to all 9 eras/personas pages not yet confirmed.