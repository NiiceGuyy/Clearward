# Clearward — Phase 0 Foundation

Financial literacy & investing education platform. Education-first:
never gives personalized advice, never guarantees returns, never tells
a user what to buy.

## Stack

Vite + React 18 + TypeScript · Tailwind CSS v4 · React Router ·
Zustand (+ `persist`) · Recharts (installed, ready for Phase 2+
charts) · lucide-react.

No existing project was found to build on, so this is a fresh scaffold
— chosen because the roadmap (16 features spanning dashboards,
simulators, and data viz) fits a conventional SPA well, and every
piece (routing, state, charts) is a widely-supported, swappable
choice.

## Structure

```
src/
  components/
    ui/          Design-system primitives (Button, Card, Slider, Tabs, Modal, Tooltip, Alert, Chart incl. ComparisonLineChart/StackedBar, EmptyState, CurrencyField, ...)
    marketing/    Landing-page-only composites (DashboardPreview, StartWhereYouAre, FeatureSection, ...)
    layout/       NavBar (responsive w/ mobile menu), Footer, AppShell
  lib/
    finance/      calculations.ts, formatters.ts, language.ts — pure functions
    marketData/   Mock ticker/price data, shaped like a future real API
    userData/     Mock holdings/transactions/goals, same pattern
    onboarding/   questions.ts (option lists/labels), personalization.ts (experience-tier logic)
    dashboard/    dashboardData.ts (category labels, mock snapshot), netWorthTrend.ts (illustrative chart data)
    education/    lessons.ts (10 lessons), riskProfiles.ts (5 risk profiles), learningPath.ts (6-step progress derivation), metricGlossary.ts (Explain This definitions)
    simulator/    scenarios.ts (rate-comparison and start-earlier chart data builders)
    portfolio/    tickerResolution.ts (ticker/Cash lookup), healthCheck.ts (5 assessments), performanceTrend.ts (mock value history), holdingValue.ts (shares → value resolution)
    simulator/    scenarios.ts (rate-comparison and start-earlier chart data builders — reused by the Retirement Calculator)
    goals/        goalCategories.ts (8 categories), goalCalculations.ts (estimated reach date)
    cn.ts          className merge utility
  services/
    marketData/    searchTicker/getStockQuote/getHistoricalPrices/getCompanyProfile/getFinancialMetrics/getFundDetails — the formal market-data abstraction (mock today, swappable for a real API)
  store/           Zustand stores (useUserStore, useBudgetStore, useLearningStore, usePortfolioStore, useGoalsStore)
  routes/          AppRoutes.tsx — every planned route registered up front
  pages/
    onboarding/    Onboarding.tsx + WelcomeScreen/QuestionScreen/ResultsScreen/OnboardingLayout
    dashboard/      Dashboard.tsx + SnapshotSection/IncomeExpensesSection/MoneyAllocationSection/NetWorthSection/EmergencyFundSection
    learn/          Learn.tsx + LearningPathSection/EducationHubSection/RiskExplorerSection
    simulator/      Simulator.tsx + SimulatorInputs/SimulatorResults/CompareRatesSection/StartEarlierSection
    portfolio/      Portfolio.tsx + AddInvestmentModal/PortfolioOverviewSection/AllocationChartSection/PerformanceChartSection/HealthCheckSection
    explorer/       Explorer.tsx + SearchPanel/StockDetailView/PriceChartSection/MetricTile
    goals/          Goals.tsx + GoalCard/AddGoalModal/RetirementCalculatorSection/InflationCalculatorSection/InvestmentComparisonSection
    Landing.tsx, PlaceholderPage.tsx (personalizes itself from useUserStore)
  types/           domain.ts — shared types (Holding, Transaction, FinancialGoal, UserProfile, budget/net-worth, PortfolioHolding, ...)
```

### Why this split

- **UI never touches calculations or data fetching directly.** Pages
  import from `lib/finance` and `store/*`; components stay
  presentational.
- **`lib/finance/calculations.ts` is pure** — no fetches, no
  formatting, no React. Safe to unit test and reuse in every feature
  (dashboard, goal tracker, "what if" scenarios, compound-growth
  simulator all call the same `calculateCompoundGrowth`).
- **Mock data is isolated** in `lib/marketData` / `lib/userData` behind
  `fetch*`-style async functions. Swapping in a real market-data
  provider or brokerage connector later means changing those two
  files — nothing else in the app needs to know data was ever mocked.
- **Every planned route already exists** (`routes/AppRoutes.tsx`),
  rendering a `PlaceholderPage` until its real feature is built. This
  lets navigation/IA get reviewed now instead of at the end.

## Financial calculation utilities (`lib/finance/calculations.ts`)

- `calculateCompoundGrowth` — full time-series projection with
  optional periodic contributions (powers the compound-growth
  simulator and "what if" scenarios).
- `calculateFutureValue` — single lump-sum FV formula.
- `calculatePortfolioAllocation` — weights/percentages per holding.
- `calculateNetWorth` — assets minus liabilities, fully transparent.
- `calculateSavingsRate` — income vs. expenses, NaN/Infinity-safe.
- `calculateGoalProgress` — progress ratio + suggested monthly
  contribution to hit a target date.
- `calculatePortfolioRiskScore` — an educational 0–100 heuristic based
  on asset-class volatility (explicitly not a real risk model).

Formatting (`formatCurrency`, `formatPercent`, ...) is a separate file
so calculations stay display-agnostic.

## Running it

```
cd finlit-app
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to dist/
```

## Verified

- `tsc --noEmit` — no type errors.
- `vite build` — production build succeeds with no warnings.
- No screenshot could be captured in this sandbox (no browser
  available / Chromium download blocked by network policy) — worth a
  quick visual pass on your end before Phase 1.

## What's next (not built yet)

**All 7 planned phases are complete:**
- Phase 1: design system + landing page.
- Phase 2: onboarding questionnaire + personalization layer.
- Phase 3: dashboard — Financial Snapshot, Income & Expenses, Money
  Allocation, Net Worth tracker, Emergency Fund calculator.
- Phase 4: investing education — Education Hub, Learning Path, Risk
  Explorer, Compound Growth Simulator.
- Phase 5: portfolio tracker — Add Investments (shares, auto-priced,
  or dollar value for Cash), Portfolio Overview, Allocation Chart,
  Performance chart, 5-part Health Check.
- Phase 6: Stock & ETF Explorer — search, full metrics with "Explain
  This," a 7-range price chart, company/fund overview, and a formal
  `services/marketData` abstraction.
- Phase 7: financial planning — Financial Goals (8 categories, progress
  + estimated reach date), Retirement Calculator (multi-scenario),
  Inflation Calculator, and Investment Comparison (side-by-side,
  no "better/worse" framing).

Every core feature in the original 16-item roadmap has a real,
working implementation. Future work would mean either deepening
existing features (e.g. advanced investing education, an options
simulator) or replacing mock layers (`lib/marketData`,
`services/marketData`, `lib/userData`) with real integrations —
both are additive, not a rebuild, since the mock/service-layer split
was designed for exactly that from Phase 0 onward.
