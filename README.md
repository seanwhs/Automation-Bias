# Automation Bias: a field guide

Static React 19 + TypeScript site. `npm ci`, then `npm run dev`, `build`, `preview`, `typecheck` or `lint`.

## Choices
- Template: official `create-vite` `react-ts` (MIT), plus **daisyUI 5** (MIT) as the open-source Tailwind component library that supplies the look. Build stays fully static for GitHub Pages. Demo assets removed.
- Design: a custom "field-manual / instrument-panel" daisyUI theme in two editions — `fieldguide` (dark teal + signal amber) and `fieldguide-light` (warm paper). Self-hosted variable fonts via Fontsource (Space Grotesk, Public Sans, JetBrains Mono — all MIT-licensed packages, OFL-licensed fonts). No CDN font requests, works offline.
- Routing: URL hash, so refreshes and deep links need no `404.html`.
- Auth: disabled (no Clerk). Native elements + daisyUI classes in place of shadcn/ui.

## Content
- Original: `src/data/guide.md`, your document (~12,600 words, 18 chapters). The Mermaid diagram is replaced by an interactive version with condensed wording.
- Added by research: seven new guide chapters since the original document — direct experiments from the AI era, a composite rubber-stamp anatomy, a safety-science toolkit, the agentic-delegation problem, self-diagnosis, a 90-day program, and legal instruments — written from public sources and labelled as added.
- Case files: `src/data/cases.ts`, 26 documented incidents (1979–2025) each tagged by failure mode (commission / omission / both), with the human-factors seam, the lesson, and a source link. Plain-language summaries; verify figures against the listed primary reports or summary articles.
- Researched evidence: `src/data/research.ts` — 11 studies/rulings with method labels, caveats and links. The home page introduction, hero stats and loop wording are new.
- The original document's figures and references have not been independently verified. New evidence and case items were checked against public sources on 29 Dec 2026.

## Added modules
`src/pages`: Auto-completion, Citations, Assessment, Game, plus **Evidence** (filterable study cards), **Case files** (`Cases.tsx`, filter by domain/failure mode/search) and the **Calibration lab** (Bayes base-rate/false-positive calculator with presets, demonstrating errors of omission). Reading progress, theme, quiz and game state persist in `localStorage` via `src/lib/store.ts`; a reset control is in the footer.

## Search library
`src/data/library.ts` holds added concepts, questions, checklists, case files and case studies, and indexes the guide. The added entries were written from general knowledge plus 2026 source checks; verify before publication.

## Dependencies and licences
| Package | Version | Licence |
| --- | --- | --- |
| daisyui | 5.8.3 | MIT |
| @fontsource-variable/space-grotesk | 6.x | MIT (font: SIL OFL) |
| @fontsource-variable/public-sans | 6.x | MIT (font: SIL OFL) |
| @fontsource-variable/jetbrains-mono | 6.x | MIT (font: SIL OFL) |
| lucide-react | 1.96.0 | ISC |
| marked | 18.4.4 | MIT |
| react | 19.3.1 | MIT |
| react-dom | 19.3.1 | MIT |
| @tailwindcss/vite | 4.3.5 | MIT |
| @types/node | 26.6.12 | MIT |
| @types/react | 19.3.4 | MIT |
| @types/react-dom | 19.3.0 | MIT |
| @vitejs/plugin-react | 6.4.0 | MIT |
| oxlint | 1.100.0 | MIT |
| tailwindcss | 4.3.5 | MIT |
| typescript | 7.1.2 | Apache-2.0 |
| vite | 8.4.6 | MIT |

Fonts are self-hosted from the Fontsource packages; the earlier Google Fonts CDN import was removed.
