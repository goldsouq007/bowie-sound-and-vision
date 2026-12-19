# Project memory

## Product intent & audience

- "Sound & Vision – The Bowie Archive": premium, cinematic interactive David Bowie digital museum covering 1947–2016; now at Version 7.
- Sections: homepage, career timeline (1947–1984 historical), discography, eras/personas, tour archive, film career, "In Their Words" quotes (footer link), favourites, historical articles, official media embeds, quiz, Interviews archive (1964–2016), and the new central "My Life with David Bowie" year-by-year personal archive.
- "My Life with David Bowie": individual pages for every year 1985–2026 (no gaps/grouping), each with personal reflection, releases, videos, tours, TV/radio, interviews, career events, and legacy content for post-2016 years; prev/next year nav, decade filters (1980s–2020s), chronological index at `/life`; auto-extends each new calendar year without code changes. Personal memories use explicit placeholders — never fabricated; author fills entries in a year-keyed data file.
- Audience: Bowie fans and general visitors; unaffiliated fan tribute with footer disclaimer.
- Deployed as a static site to GitHub Pages, must run entirely free.

## Brand personality & voice

- Cinematic, archive-like, premium "digital museum" feel; encyclopedic but engaging.
- Strong emphasis on historical accuracy and source attribution; no invented quotations, memories, or content.

## Visual design & UX direction

- Era-themed identity: six named era palettes/motifs (Ziggy Stardust, Aladdin Sane, Thin White Duke, Berlin Years, Let's Dance, Blackstar) used across cards and theming; discography grouped chronologically by era with era-coloured headings.
- Hero: original hand-built animated SVG artwork (stardust halo, abstract profile with Ziggy ring, lightning bolt gradient, five-pointed Blackstar, neon arc, Berlin Wall bars); lighter overlay and larger mobile presence in V3.
- Header/nav: 80px tall, brighter idle links (stone-300) with white hover, amber active state; responsive tiers — full nav on very wide screens, compact "Menu" dropdown on laptops, full mobile menu on small screens; nav must not wrap. "My Life with David Bowie" is now the first nav item.
- Homepage leads with a large "My Life with David Bowie" panel directly under the hero.
- Typography: Cormorant Garamond / Inter / IBM Plex Mono.
- Dense, museum-wall layouts; minimal empty space; tight homepage spacing.
- Discography: modal detail views; singles shelf with play buttons.
- Interviews page: chronological year grouping with empty years left visibly empty; filters by year, decade, era, format and subject.
- Life-archive index marks each year as personal entry, historical, or "Awaiting entry"; year badges flip when a personal memory is added.

## Decisions, constraints & rationale

- Stack: React + TypeScript + Vite (Tailwind, lucide-react, `@/` alias only, per `.bolt/prompt`).
- All content in modular structured data files under `src/data/` (one file per topic), including interviews and per-year life-archive entries keyed by year.
- Custom lightweight hash-based router; routes `/life` (index) and `/life/:year`; static-only architecture: no database, paid services, API keys, or unnecessary dependencies.
- Life-archive historical facts (releases, videos, tours, events) are derived at runtime from the existing data files for consistency; legacy years reference No Plan EP, Never Let Me Down rework, Toy, Moonage Daydream, V&A Bowie Centre (2025).
- Legal/media policy: only legally permitted images; music/video via official YouTube embeds only; no reproduction of copyrighted transcripts; no fabricated personal memories — placeholders until author supplies original writings.
- Facts must be verifiable and sourced: Hall of Fame induction 1996; Blackstar symbol has five points; verified album dates (Hunky Dory 17 Dec 1971; Toy 26 Nov 2021 box set / 7 Jan 2022 standalone, UK #5); chart positions cite Official Charts Company / Billboard.
- Album types distinguished: studio / live / compilation / "Band album" (Tin Machine) with its own filter; studio counts exclude band releases.
- Prefer targeted incremental improvements over rebuilds to conserve tokens; preserve all existing pages, content, and deployment config.
- Repository `goldsouq007/bowie-sound-and-vision`; Vite base path `/bowie-sound-and-vision/`; GitHub Pages deploy via GitHub Actions — only the Vite base path needs updating on renames. Sync via Bolt's project syncing, not manual git.
- Interview archive entries limited to reliably documented items; 2016 contains only posthumous statements.

## Open questions & assumptions

- Rights-cleared Bowie-era imagery still awaited; original SVG artwork serves as the licensed-safe visual composition.
- Personal memory placeholders await the author's original writings across all 1985–2026 years.
- Interview archive is a starter selection (13 entries); 1964 entry is archival-listing based; radio-era coverage is thin.
- Quiz has 15 questions; discography ~30 albums — may need user review for completeness.
- Assumes GitHub Actions Pages enabled; V3 deployment not yet visually verified.
- Era palettes defined for six showcase eras; extending theming to all 9 eras/personas pages not yet confirmed.
- Life-archive post-2016 legacy entries (incl. open 2026 slot) may need periodic updates as new archival releases/events occur.