# Project memory

## Product intent & audience

- "Sound & Vision – The Bowie Archive": premium, cinematic interactive David Bowie digital museum covering 1947–2016.
- Sections: homepage, career timeline, discography (albums + singles), eras/personas, tour archive, film career, personal memories, favourites, historical articles, official media embeds, interactive quiz.
- Audience: Bowie fans and general visitors; unaffiliated fan tribute with footer disclaimer.
- Deployed as a static site to GitHub Pages (`goldsouq007/bowie-archive`), must run entirely free.

## Brand personality & voice

- Cinematic, archive-like, premium; tone celebrates Bowie's constant reinvention.
- Encyclopedic but engaging; quiz explanations add storytelling.

## Visual design & UX direction

- Signature pattern: each Bowie era has its own distinctive visual identity (palette, typography mood, glow/imagery) that can recolor whole pages; era selector on homepage recolors the hero.
- Homepage: cinematic slow-zoom hero, archive statistics strip, era selector.
- Timeline: category filters (Life/Music/Film/Tours/Milestones), clickable year rail, vertical timeline.
- Discography: modal detail views (tracklists, chart positions, era theming); singles shelf with play buttons.
- Watch/Listen page: official YouTube embeds only; imagery from free-license Pexels stock (placeholder until rights-cleared Bowie images).
- Fully responsive.

## Decisions, constraints & rationale

- Stack: React + TypeScript + Vite (per `.bolt/prompt`: Tailwind, lucide-react, `@/` alias only).
- All content in structured data files under `src/data/` (one file per topic: eras, timeline, discography, tours, films, memories, favourites, articles, quiz, media) for easy expansion without code changes.
- Custom lightweight hash-based router (no router dependency).
- Static-only architecture: no database, paid services, API keys, or unnecessary dependencies.
- Legal/media policy: only legally permitted images; music/video exclusively via official YouTube embeds.
- GitHub Pages: build base path `/bowie-archive/`, output `dist/`, GitHub Actions deploy workflow; user must enable Pages with "GitHub Actions" source.

## Open questions & assumptions

- Placeholder stock photos used per era; awaiting rights-cleared Bowie-era imagery (swap is one-line per era).
- Quiz has 15 questions; discography ~30 albums — may need user review for completeness/accuracy.
- Assumes GitHub Actions Pages deployment is acceptable to the user (needs one-time Settings enablement).