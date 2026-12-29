# Automation Bias: a field guide

Static React 19 + TypeScript site. `npm ci`, then `npm run dev`, `build`, `preview`, `typecheck` or `lint`.

## Choices
- Template: official `create-vite` `react-ts` (github.com/vitejs/vite, MIT). Small, static output suits GitHub Pages. Demo assets removed; Tailwind v4 added.
- Design: from the sample site, a two-tier sticky header, full-width alternating bands, teal/yellow palette, light and dark. No sample branding, text or images.
- Routing: URL hash, so refreshes and deep links need no `404.html`.
- Auth: disabled (no Clerk). Native elements are used in place of shadcn/ui.

## Content
- Original: `src/data/guide.md`, your document. The Mermaid diagram is replaced by an interactive version with condensed wording. One added section, "Experiments: Direct Evidence From the AI Era", was researched and written in this expansion.
- Researched: `src/data/research.ts`, with source links, method labels and caveats. The home page introduction and loop wording are new summaries.
- The original document's figures and references have not been independently verified. New evidence items were checked against primary sources on 29 Dec 2026.

## Added modules
Auto-completion bias, citations, assessment and game live in `src/pages`, with their content in `src/data/modules.ts`. The Evidence page (`pages/Evidence.tsx`) filters `research.ts` by domain and labels each study's method. The Calibration lab (`pages/Calibration.tsx`) is a base-rate and false-positive calculator demonstrating errors of omission. Reading progress, theme, quiz and game state persist in `localStorage` via `src/lib/store.ts`; a reset control is in the footer.

## Search library
`src/data/library.ts` holds added concepts, questions, checklists and case studies, and indexes the guide. The added entries were written from general knowledge and need checking before publication.

## Dependencies and licences
| Package | Version | Licence |
| --- | --- | --- |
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

Fonts: Baloo 2 and Figtree (SIL OFL), loaded from Google Fonts.
