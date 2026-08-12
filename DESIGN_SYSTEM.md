# Clearward — Design System ("Horizon")

## Philosophy

"A knowledgeable friend who explains finance without making you feel
stupid." The user should feel curious, comfortable, confident,
encouraged, and in control — never talked down to, never overwhelmed.
Explicitly avoiding the Bloomberg-terminal / crypto-exchange /
corporate-bank look.

**Signature idea:** the *Horizon* motif — scattered points (financial
confusion) resolving into one smooth, ascending line (clarity). Shown
in the landing hero divider (`HorizonMotif.tsx`).

## Color

Defined as CSS variables in `src/index.css` under `@theme`, which
Tailwind v4 turns directly into utility classes (`bg-harbor`,
`text-sage-600`, etc).

| Token | Hex | Use |
|---|---|---|
| `harbor` | `#14213d` | Deep navy — primary text, dark surfaces, nav |
| `paper` | `#f7f5f0` | Warm white/light gray app background |
| `paper-100` | `#fffefb` | Card/surface background |
| `sage` | `#16805a` | Primary accent — emerald green, growth, primary CTA |
| `teal` | `#3f93a6` | Secondary accent — soft blue/teal, highlights, secondary CTA |
| `slate` | `#626b7a` | Secondary text |
| `brick` | `#b65141` | Negative/caution only — used sparingly |
| `line` | `#e4e1d9` | Hairline borders |

Each of `harbor`, `sage`, `teal`, `slate`, `brick` also has
`-50/-100/-600/-700` tints for hover states and tinted backgrounds
(e.g. `bg-sage-50`).

**Rule:** `brick` (red) is reserved for genuinely negative/cautionary
states (a loss, a warning, an error) — never used decoratively. This
is what keeps it meaningful the moment a user actually sees it.

## Type

- **Display** — `Fraunces` (variable serif): headlines only, used with
  restraint.
- **Body** — `Inter`: everything else — paragraphs, nav, UI labels.
- **Figures** — Inter with tabular numerals (`.font-figures` utility,
  `font-variant-numeric: tabular-nums`): dollar amounts, percentages,
  tickers, dates in data tables. Deliberately not a monospace face —
  most monospace fonts put a slash or dot through the zero for
  disambiguation, which reads as visual noise at a glance; Inter's
  zero is plain, and `tabular-nums` still keeps columns of figures
  aligned.

## Layout

- Soft, generous radii (`--radius-sm` 10px through `--radius-xl` 28px)
  — never sharp corners.
- Low-contrast, soft shadows (`--shadow-soft`, `--shadow-lift`)
  instead of glossy card shadows.
- `Container` caps content at `max-w-6xl`; `Section` provides standard
  vertical rhythm + optional eyebrow/title/description header.
- Fully responsive: nav collapses to a hamburger menu below `md`,
  feature sections stack to a single column, hero grid stacks.

## Components (`src/components/ui`)

Core: `Button` (+ `buttonVariants` for link-styled CTAs), `Card` /
`CardHeader` / `CardTitle`, `Badge`, `Stat`, `ProgressBar`, `Input` /
`Label`, `Disclaimer`, `HorizonMotif`.

Phase 1 additions: `Slider` (draggable range input with live value
display), `Tabs` / `TabsList` / `TabsTrigger` / `TabsContent`
(keyboard-accessible, no external dep), `Modal` (focus-trapping
dialog, Escape to close), `Tooltip` (hover/focus popover — powers the
"Explain This" pattern), `Alert` (info/success/warning/negative inline
callouts), `Chart` (`GrowthAreaChart`, `AllocationDonutChart` —
Recharts wrapped in the design system's colors/tooltip styling).

## Marketing components (`src/components/marketing`)

Landing-page-specific building blocks, kept separate from `ui/` since
they compose the primitives into specific product-preview widgets:
`DashboardPreview`, `StartWhereYouAre`, `FeatureSection` (generic
alternating layout), `RiskExplorerPreview`, `CompoundGrowthPreview`,
`PortfolioPreview`, `EducationPreview`, `GoalsPreview`,
`ExplainThisDemo`. Every preview pulls from the real `lib/finance`
calculations and mock data layers — nothing on the landing page is a
static screenshot or fabricated statistic.

## Voice

- Prefer: hypothetical, estimated, potential, example, historical, could, may.
- Avoid: guaranteed, will earn, you should buy, promised, certain to.
- No fake testimonials, no fake usage statistics, no claimed
  partnerships/certifications.
- Buttons/labels use active voice describing what the user controls
  ("Get started", "Set a goal") — never system-speak.

All disclaimer copy is centralized in `lib/finance/language.ts` — new
features should import `DISCLAIMERS` rather than writing new copy.
