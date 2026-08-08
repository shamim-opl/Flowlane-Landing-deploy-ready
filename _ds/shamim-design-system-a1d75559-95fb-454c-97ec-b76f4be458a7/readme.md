# Shamim Design System

A modern, scalable SaaS design system for dashboards, landing pages, admin panels, AI products, fintech, edtech, and enterprise web apps. Aesthetic direction: Apple-inspired simplicity, Linear.app precision, Framer-quality interactions, Stripe-inspired layouts, Notion-like whitespace.

## Sources
- Brand brief (colors, type, spacing, radius, component list) provided directly by the user — no codebase or Figma file was attached.
- `uploads/f2829744d7b445579134bba9f88e379f.jpg` — a reference screenshot of a task-management SaaS marketing site + in-app dashboard (kanban board, stat cards, onboarding steps, chat panel). Used as **style inspiration only** for layout/component patterns (kanban cards, stat tiles, avatar stacks, step lists) — not as a source of brand identity. Its logo/name ("TaskGo" / "Task Pilot") belongs to that reference asset and was **not** reused; this design system's own name, "Shamim," is used throughout instead.
- No logo file was provided — wordmark "Shamim" in Inter renders wherever a mark would go. See Iconography for icon sourcing.

## Products modeled
Two illustrative UI kits were built to exercise the component set against real layouts:
1. **Marketing site** (`ui_kits/marketing-site/`) — hero, feature cards, stats, onboarding steps, footer.
2. **Product dashboard** (`ui_kits/dashboard/`) — sidebar nav, top bar with search, kanban task board, add-task dialog, toast confirmation.

## Intentional additions
No component source was attached, so the standard SaaS primitive set was authored from scratch, sized to the brand brief: Button, IconButton, Input, Select, Checkbox, Radio, Switch, Card, Badge, Tag, Avatar/AvatarGroup, ProgressBar, StatCard, Dialog, Toast, Tooltip, Tabs. `StatCard`, `Avatar`/`AvatarGroup`, and `ProgressBar` were added beyond a bare-minimum set because the reference screenshot and brief (fintech/edtech dashboards, "40% faster" style metrics, task-assignee avatar stacks) call for them directly.

## Index
- `styles.css` — root stylesheet, `@import`s every token file. Link this one file.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `radius.css`, `shadows.css`, `fonts.css`
- `components/buttons/` — Button, IconButton
- `components/forms/` — Input, Select, Checkbox, Radio, Switch
- `components/data-display/` — Card, Badge, Tag, Avatar, AvatarGroup, ProgressBar, StatCard
- `components/feedback/` — Dialog, Toast, Tooltip
- `components/navigation/` — Tabs
- `guidelines/` — foundation specimen cards (colors, type, spacing, radius, shadows)
- `ui_kits/marketing-site/`, `ui_kits/dashboard/` — full-screen recreations
- `SKILL.md` — portable skill file for use outside this environment

## Content fundamentals
- **Voice**: direct, benefit-first, second person ("Simplify Task Management, Boost Productivity", "Easily manage tasks and enhance productivity from start to finish"). Headlines lead with the outcome, not the feature.
- **Casing**: Title Case for headlines and nav labels ("Get Started In Just 3 Easy Steps"); sentence case for body copy and helper text.
- **Sentence rhythm**: short headline (5–8 words) + one supporting sentence (12–18 words). Avoid stacking more than two sentences in an intro paragraph.
- **CTAs**: verb-first, specific — "Get Started Free", "Book a Demo" — never bare "Submit" or "Click Here".
- **Numbers as proof**: quantified claims ("40% faster", "10k+ active users") pair a bold stat with one clause of context, styled as a `StatCard`.
- **Emoji**: not used in product or marketing copy — the brand relies on typographic hierarchy and color, not emoji, for emphasis.
- **Tone**: confident and calm, never hypey or exclamation-heavy; no "!" in headlines.

## Visual foundations
- **Color**: one brand hue (`--color-primary`, #6C63FF indigo) carries all emphasis — CTAs, active states, chart/progress accents. Neutrals do the heavy lifting for text and surfaces (`--color-heading` #101828, `--color-body` #475467, `--color-border` #EAECF0). Semantic colors (success/warning/error) are reserved strictly for status, never decoration.
- **Type**: Inter throughout, one family for display and body — no serif, no mono in UI copy. Display/H1/H2 are bold and tight-leading (72/64/56px → 56–72px line-height); body copy is roomy at 16/28 and 14/22 for comfortable long-form reading.
- **Spacing**: strict 8px system (4–128px scale). Section padding is generous (64–96px vertical) in the Notion/Stripe mold — whitespace is the primary structuring device, not rules or dividers.
- **Backgrounds**: flat white or a very light indigo radial wash behind hero sections (`--primary-50` fading to white) — no photography, no textures, no illustration. Product screenshots/mockups sit inside bordered, shadowed frames rather than full-bleed.
- **Radius**: rounded throughout — 12px small controls, 16px cards, 24px large surfaces, full pill for buttons/badges/switches. Never sharp corners.
- **Shadows**: soft, two-layer, low-opacity (`--shadow-card`); hover states lift with a slightly larger, still-soft shadow plus a 2px translateY — never a hard drop shadow or colored glow.
- **Borders**: 1px `--color-border` on cards/inputs at rest; borders lighten (not disappear) rather than being the primary depth cue — shadow does that work.
- **Animation**: fades and small translateY moves only, 0.3s, standard ease (`cubic-bezier(.4,0,.2,1)`). No bounce, no spring overshoot, no spin loaders in default states.
- **Hover states**: buttons darken one step (primary → primary-600) and lift 1px; cards lift with shadow growth; ghost/outline buttons gain a light neutral fill. No color-inversion hovers.
- **Press/active states**: buttons drop to the next darker token (primary-700) with no added transform — press reads as "settling," not shrinking.
- **Transparency/blur**: used only for scrims behind modals (`rgba(16,24,40,.4)` + slight blur) — never on persistent chrome.
- **Imagery**: none provided; when used, product screenshots should be clean, light-mode, cool-toned (matches the indigo brand), never warm/grainy.
- **Cards**: white fill, 1px border, soft shadow, 16px radius, hoverable variant lifts — this is the one repeated "container" pattern across the system (never a colored left border accent).

## Iconography
No icon codebase or sprite was provided. **Lucide** is specified in the brand brief and is used via inline SVG matching Lucide's 1.5–2px stroke weight, round caps/joins, 20–24px default size — the closest CDN-available match to the brief's own choice, so no substitution flag is needed. No emoji, no unicode glyphs as icons. If a future handoff includes the actual Lucide React package, swap the inline SVGs for `lucide-react` imports directly.

## Fonts
Inter is loaded via Google Fonts (`tokens/fonts.css`) since no local webfont files were provided — Inter is the brief's own specified family, so this is a hosting choice, not a substitution. `--font-mono` currently falls back to system mono stacks ('SF Mono', ui-monospace, etc.) — no monospace usage was specified in the brief; add a real mono family/file if code blocks are needed later.
