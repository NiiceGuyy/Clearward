import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, ShieldCheck } from 'lucide-react';
import { buttonVariants, Container, Disclaimer, HorizonMotif, Section } from '@/components/ui';
import { DashboardPreview } from '@/components/marketing/DashboardPreview';
import { StartWhereYouAre } from '@/components/marketing/StartWhereYouAre';
import { FeatureSection } from '@/components/marketing/FeatureSection';
import { RiskExplorerPreview } from '@/components/marketing/RiskExplorerPreview';
import { CompoundGrowthPreview } from '@/components/marketing/CompoundGrowthPreview';
import { PortfolioPreview } from '@/components/marketing/PortfolioPreview';
import { EducationPreview } from '@/components/marketing/EducationPreview';
import { GoalsPreview } from '@/components/marketing/GoalsPreview';
import { ExplainThisDemo } from '@/components/marketing/ExplainThisDemo';

const TRUST_POINTS = [
  {
    icon: BookOpen,
    title: 'Explains, never instructs',
    body: "We break down how money and investing work in plain language — you decide what to do with it.",
  },
  {
    icon: ShieldCheck,
    title: 'No guaranteed returns, ever',
    body: 'Every projection is labeled hypothetical or historical. If a number sounds like a promise, we rewrote it.',
  },
  {
    icon: Compass,
    title: 'Built for wherever you start',
    body: 'Whether you have $50 or $50,000, the explanations meet you at your level — no judgment, no jargon test.',
  },
];

export function Landing() {
  return (
    <>
      {/* ---------------------------------------------------------- Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <Container className="grid items-center gap-12 py-16 md:grid-cols-[1fr_0.95fr] md:py-24">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-sage-50 px-3 py-1 text-sm font-medium text-sage-600">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              A knowledgeable friend for your money
            </p>
            <h1 className="font-display text-4xl font-medium leading-[1.1] text-harbor sm:text-5xl md:text-[3.2rem]">
              Investing doesn't have to be intimidating.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate">
              Understand your money, explore your investing options, and see how small decisions
              today could potentially impact your financial future.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/onboarding" className={buttonVariants('primary', 'lg')}>
                Explore Your Financial Future
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/dashboard" className={buttonVariants('outline', 'lg')}>
                Explore Demo
              </Link>
            </div>
            <p className="mt-5 text-sm text-slate-300">
              No jargon quiz to pass first. No account required to look around.
            </p>
          </div>

          <div className="relative">
            <DashboardPreview />
          </div>
        </Container>

        <div className="border-t border-line bg-paper-100">
          <Container className="flex items-center justify-center py-8">
            <HorizonMotif className="h-16 w-full max-w-md opacity-80" />
          </Container>
        </div>
      </section>

      {/* ------------------------------------------------------ Trust strip */}
      <Section className="py-14 md:py-16">
        <div className="grid gap-8 sm:grid-cols-3">
          {TRUST_POINTS.map(({ icon: Icon, title, body }) => (
            <div key={title}>
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] bg-harbor text-paper-100">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-medium text-harbor">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate">{body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* --------------------------------------------------- Start where you are */}
      <Section
        className="border-t border-line bg-paper-100"
        eyebrow="Wherever you're starting"
        title="Start where you are"
        description="Pick the sentence that sounds most like you — everything after this adjusts to fit."
      >
        <StartWhereYouAre />
      </Section>

      {/* --------------------------------------------------------- Feature previews */}
      <FeatureSection
        eyebrow="Risk Explorer"
        title="See what 'risk' actually means for your money"
        description="Drag one slider and watch the plain-language explanation change with it — no textbook definitions, just what it means for you."
        bullets={[
          'Five comfort levels, each explained in everyday language',
          'No assumption that more risk is automatically better',
          'Pairs with your goals, not a generic model portfolio',
        ]}
        linkTo="/learn#risk-explorer"
        linkLabel="Try the risk explorer"
        visual={<RiskExplorerPreview />}
      />

      <FeatureSection
        eyebrow="Compound Growth Simulator"
        title="Watch small, steady contributions add up"
        description="Adjust your starting amount, monthly contribution, and time horizon to see a hypothetical trajectory — built to build intuition, not to predict the future."
        bullets={[
          'Every number is clearly labeled hypothetical or historical',
          'See contributed principal vs. estimated growth, side by side',
          'No guaranteed-return language, ever',
        ]}
        linkTo="/simulator"
        linkLabel="Try the growth simulator"
        visual={<CompoundGrowthPreview />}
        reverse
      />

      <FeatureSection
        eyebrow="Portfolio Tracker & Analysis"
        title="See your whole mix in one glance"
        description="A calm, readable breakdown of what you own and how it's allocated — the picture you'd otherwise have to piece together across statements."
        bullets={[
          'Allocation by asset class, not just a list of tickers',
          'Built to describe your portfolio, never to recommend trades',
          'Ready to connect to a real brokerage later',
        ]}
        linkTo="/portfolio"
        linkLabel="See portfolio tools"
        visual={<PortfolioPreview />}
      />

      <FeatureSection
        eyebrow="Investment Education"
        title="Lessons that meet you at your level"
        description="Short, plain-language lessons — from 'what is a stock' to advanced portfolio concepts — with nothing gated behind jargon you haven't learned yet."
        bullets={[
          'Bite-sized: most lessons take under 6 minutes',
          'Beginner through advanced, at your own pace',
          "No quiz required before you're allowed to start",
        ]}
        linkTo="/learn"
        linkLabel="Browse lessons"
        visual={<EducationPreview />}
        reverse
      />

      <FeatureSection
        eyebrow="Financial Goals"
        title="Aim at something real, and see your pace"
        description="Set a goal grounded in your actual numbers, and watch your progress update — no shame if it's slow, just a clear picture of where you stand."
        bullets={[
          "Progress shown as your pace, not a grade",
          'Works for anything — emergency fund, a trip, a down payment',
          'Suggests a monthly amount to stay on track, if you want it',
        ]}
        linkTo="/goals"
        linkLabel="Set a goal"
        visual={<GoalsPreview />}
      />

      {/* ------------------------------------------------------- Explain This */}
      <FeatureSection
        eyebrow="Explain This"
        title="Never get stuck on a word you don't know"
        description="Any unfamiliar term throughout Clearward comes with a plain-language explanation, right where you need it — no tab-switching to look something up."
        bullets={[
          "Hover or tap any underlined term for a quick definition",
          'Written the way a knowledgeable friend would explain it',
          'No assumption you already know the vocabulary',
        ]}
        linkTo="/learn"
        linkLabel="See it in the lessons"
        visual={<ExplainThisDemo />}
        reverse
      />

      {/* --------------------------------------------------------- Philosophy */}
      <Section className="border-t border-line">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-2xl italic leading-relaxed text-harbor md:text-3xl">
            "Money stops feeling scary the moment you can see it clearly."
          </p>
          <p className="mt-6 text-[15px] leading-relaxed text-slate">
            We built Clearward on one rule: it teaches, it doesn't tell you what to do. Every
            simulator uses hypothetical or historical figures, every comparison shows trade-offs
            instead of picking a winner, and nothing here will ever make you feel behind for
            asking a basic question.
          </p>
        </div>
      </Section>

      {/* ---------------------------------------------------------------- CTA */}
      <Section className="border-t border-line pb-24">
        <div className="overflow-hidden rounded-[var(--radius-xl)] bg-harbor px-8 py-14 text-center md:px-16">
          <h2 className="font-display text-3xl font-medium text-paper-100 md:text-4xl">
            Your money, explained — starting today.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[15px] text-paper-100/70">
            A short questionnaire is all it takes to personalize what you see. Nothing is locked
            behind a paywall to get started.
          </p>
          <div className="mt-8 flex justify-center">
            <Link to="/onboarding" className={buttonVariants('secondary', 'lg')}>
              Explore Your Financial Future
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <Disclaimer variant="notAdvice" className="mx-auto mt-10 max-w-2xl" />
      </Section>
    </>
  );
}
