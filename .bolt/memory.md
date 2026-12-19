# Project memory

## Product intent & audience

- "Sound & Vision – The Bowie Archive": premium, cinematic interactive David Bowie digital museum covering 1947–2016; now at Version 3.
- Sections: homepage, career timeline, discography, eras/personas, tour archive, film career, My Bowie Journey (personal memories with six expandable chapters), "In Their Words" third-party quotes (footer link), favourites, historical articles, official media embeds, interactive quiz, and the new "Bowie in His Own Words" Interviews archive (1964–2016).
- Audience: Bowie fans and general visitors; unaffiliated fan tribute with footer disclaimer.
- Deployed as a static site to GitHub Pages, must run entirely free.

## Brand personality & voice

- Cinematic, archive-like, premium "digital museum" feel; encyclopedic but engaging.
- Strong emphasis on historical accuracy and source attribution; no invented quotations or content.

## Visual design & UX direction

- Era-themed identity: six named era palettes/motifs (Ziggy Stardust, Aladdin Sane, Thin White Duke, Berlin Years, Let's Dance, Blackstar) used across cards and theming; discography grouped chronologically by era with era-coloured headings.
- Hero: original hand-built animated SVG artwork (stardust halo, abstract profile with Ziggy ring, lightning bolt gradient, five-pointed Blackstar, neon arc, Berlin Wall bars); lighter overlay and larger mobile presence in V3.
- Header/nav: 80px tall, brighter idle links (stone-300) with white hover, amber active state; responsive tiers — full nav on very wide screens, compact "Menu" dropdown on laptops, full mobile menu on small devices; nav must not wrap.
- Typography: Cormorant Garamond / Inter / IBM Plex Mono.
- Dense, museum-wall layouts; minimal empty space; tight homepage spacing.
- Discography: modal detail views (release date, collaborators, historical significance, sourced chart positions); singles shelf with play buttons.
- Interviews page: chronological year grouping with empty years left visibly empty; filters by year, decade, era, format and subject.

## Decisions, constraints & rationale

- Stack: React + TypeScript + Vite (Tailwind, lucide-react, `@/` alias only, per `.bolt/prompt`).
- All content in modular structured data files under `src/data/` (one file per topic), including interviews data built for progressive expansion.
- Custom lightweight hash-based router; static-only architecture: no database, paid services, API keys, or unnecessary dependencies.
- Legal/media policy: only legally permitted images; music/video via official YouTube embeds only; no reproduction of copyrighted interview transcripts or invented quotations.
- Facts must be verifiable and sourced: Hall of Fame induction is **1996**; Blackstar symbol has **five points**; album release dates verified (e.g. Hunky Dory 17 Dec 1971, Toy 26 Nov 2021 box set / 7 Jan 2022 standalone, UK #5); chart positions cite Official Charts Company / Billboard with a sources note on the discography page.
- Album types distinguished: studio / live / compilation / "Band album" (Tin Machine) with its own filter; studio counts exclude band releases.
- Prefer targeted incremental improvements over rebuilds to conserve tokens; preserve all existing pages, content, and deployment config.
- Repository `goldsouq007/bowie-sound-and-vision`; Vite base path `/bowie-sound-and-vision/`; GitHub Pages deploy via GitHub Actions with dynamic repo name — only the Vite base path needs updating on renames. Sync happens via Bolt's project syncing, not manual git commands.
- Interview archive entries limited to reliably documented items; 2016 contains only posthumous statements (Bowie gave no interviews that year).

## Open questions & assumptions

- Rights-cleared Bowie-era imagery still awaited; original SVG artwork serves as the licensed-safe visual composition.
- Interview archive is a starter selection (13 entries); radio-era coverage is thin and the 1964 entry is archival-listing based — user may want to add or trim entries as it grows.
- Quiz has 15 questions; discography ~30 albums — may need user review for completeness/accuracy.
- Assumes user has enabled GitHub Actions Pages; V3 deployment not yet visually verified.
- Era palettes defined for six showcase eras; extending theming to all 9 eras/personas pages not yet confirmed.