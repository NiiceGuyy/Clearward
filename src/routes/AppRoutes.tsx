import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Landing } from '@/pages/Landing';
import { PlaceholderPage } from '@/pages/PlaceholderPage';

// Landing loads eagerly (it's the entry point for most visitors).
// Everything past it is route-split — recharts and each feature's
// page code only download once someone actually navigates there,
// instead of all being bundled into one large initial download.
const Onboarding = lazy(() => import('@/pages/onboarding/Onboarding').then((m) => ({ default: m.Onboarding })));
const Dashboard = lazy(() => import('@/pages/dashboard/Dashboard').then((m) => ({ default: m.Dashboard })));
const Learn = lazy(() => import('@/pages/learn/Learn').then((m) => ({ default: m.Learn })));
const Simulator = lazy(() => import('@/pages/simulator/Simulator').then((m) => ({ default: m.Simulator })));
const Portfolio = lazy(() => import('@/pages/portfolio/Portfolio').then((m) => ({ default: m.Portfolio })));
const Explorer = lazy(() => import('@/pages/explorer/Explorer').then((m) => ({ default: m.Explorer })));
const Goals = lazy(() => import('@/pages/goals/Goals').then((m) => ({ default: m.Goals })));

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-sage border-t-transparent" aria-label="Loading" />
    </div>
  );
}

/**
 * Every route the product will eventually need is registered here,
 * even before its real page exists — new phases fill in a page
 * component and swap the `<PlaceholderPage />` for it, without
 * touching this file's structure.
 */
export function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<Landing />} />

        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/simulator" element={<Simulator />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/explorer" element={<Explorer />} />
        <Route path="/goals" element={<Goals />} />
        <Route
          path="*"
          element={
            <PlaceholderPage
              title="Page not found"
              description="Let's get you back on track."
            />
          }
        />
      </Routes>
    </Suspense>
  );
}
