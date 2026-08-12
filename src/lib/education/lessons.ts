import type { LucideIcon } from 'lucide-react';
import {
  BarChart3,
  Briefcase,
  Calculator,
  Landmark,
  Layers,
  Shuffle,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  Vault,
} from 'lucide-react';

export interface Lesson {
  id: string;
  title: string;
  icon: LucideIcon;
  /** One-sentence, plain-language answer — the whole point in a single line. */
  hook: string;
  /** A relatable comparison to make the concept click. */
  analogy: string;
  /** 3–4 short, concrete takeaways. */
  keyPoints: string[];
  minutes: number;
}

export const LESSONS: Lesson[] = [
  {
    id: 'what-is-a-stock',
    title: 'What is a stock?',
    icon: TrendingUp,
    hook: 'A stock is a small slice of ownership in a company.',
    analogy: 'Think of a company as a pizza — a share of stock is one slice of that pizza.',
    keyPoints: [
      'Buying a stock makes you a partial owner of that company',
      'Its value can go up or down based on how the company — and the market — is doing',
      'You can potentially gain if the price rises, or lose if it falls',
      'Some stocks also pay a small regular amount called a dividend',
    ],
    minutes: 3,
  },
  {
    id: 'what-is-an-etf',
    title: 'What is an ETF?',
    icon: Layers,
    hook: 'An ETF (exchange-traded fund) is a basket holding many investments at once.',
    analogy: 'Instead of buying one slice of pizza, an ETF is a sampler platter with a little bit of many dishes.',
    keyPoints: [
      'One ETF share can represent ownership across dozens or hundreds of companies',
      'This spreads out risk — one company having a bad day matters less',
      'ETFs trade throughout the day, like a stock',
      'Popular with beginners for built-in diversification',
    ],
    minutes: 3,
  },
  {
    id: 'what-is-a-bond',
    title: 'What is a bond?',
    icon: Landmark,
    hook: 'A bond is essentially a loan you give to a company or government.',
    analogy: "It's like lending a friend $100 — they promise to pay it back, plus a little extra as thanks.",
    keyPoints: [
      'You lend money for a set period and get it back with interest',
      'Bonds are generally steadier than stocks, but usually grow more slowly',
      'Both governments and companies issue bonds to raise money',
      "Often used to balance out a portfolio's ups and downs",
    ],
    minutes: 3,
  },
  {
    id: 'what-is-diversification',
    title: 'What is diversification?',
    icon: Shuffle,
    hook: "Diversification means not putting all your eggs in one basket.",
    analogy: "Drop one basket of eggs and you lose them all — spread them across several and one mishap won't wipe you out.",
    keyPoints: [
      'Spreading money across investments reduces the impact of any single one doing poorly',
      'Can mean mixing asset types, or spreading within one type across companies and sectors',
      "Doesn't eliminate risk, but it can smooth out the ride",
      'ETFs and mutual funds are an easy way to diversify instantly',
    ],
    minutes: 4,
  },
  {
    id: 'what-is-compound-interest',
    title: 'What is compound interest?',
    icon: Sparkles,
    hook: 'Compound interest is growth building on top of previous growth.',
    analogy: 'Like a snowball rolling downhill — it picks up more snow as it grows, so it grows faster and faster.',
    keyPoints: [
      "You earn returns not just on what you put in, but on what you've already earned",
      'The earlier you start, the more time compounding has to work',
      'Small, regular contributions can add up meaningfully over decades',
      'This is the core idea behind the Compound Growth Simulator',
    ],
    minutes: 3,
  },
  {
    id: 'what-is-a-401k',
    title: 'What is a 401(k)?',
    icon: Briefcase,
    hook: 'A 401(k) is a retirement account many employers offer, often with free matching money.',
    analogy: "It's a savings account with a lid that stays closed until retirement age, in exchange for helpful tax perks.",
    keyPoints: [
      'Contributions often come directly from your paycheck, before you see the money',
      'Many employers match a portion of what you contribute — often called "free money"',
      'Money grows with tax advantages, generally meant to stay invested until retirement',
      'Withdrawing early usually comes with taxes and penalties',
    ],
    minutes: 4,
  },
  {
    id: 'what-is-an-ira',
    title: 'What is an IRA?',
    icon: Vault,
    hook: 'An IRA (Individual Retirement Account) is a retirement account you open yourself, outside of an employer.',
    analogy: "If a 401(k) is the retirement account your workplace sets up, an IRA is the one you set up on your own.",
    keyPoints: [
      'Anyone with earned income can typically open one, employer or not',
      'Comes in a couple of common types (like Traditional and Roth) with different tax treatments',
      "You choose the investments inside it — it's a container, not an investment itself",
      'Has annual contribution limits set by the government',
    ],
    minutes: 4,
  },
  {
    id: 'what-is-an-index-fund',
    title: 'What is an index fund?',
    icon: BarChart3,
    hook: 'An index fund tries to match the performance of a whole market, rather than beat it.',
    analogy: 'Instead of trying to pick the best players on a team, you just buy the entire team.',
    keyPoints: [
      'Tracks a benchmark, like a list of hundreds of large companies',
      'Tends to have very low fees since there’s no active guessing involved',
      'A common way to get instant, broad diversification',
      'Often used as a simple, beginner-friendly building block',
    ],
    minutes: 3,
  },
  {
    id: 'what-is-investment-risk',
    title: 'What does investment risk mean?',
    icon: ShieldAlert,
    hook: "Investment risk is the chance that an investment's value moves — including downward — before you need the money.",
    analogy: "It's a bit like weather — generally predictable in pattern, but any given day can surprise you.",
    keyPoints: [
      'Higher potential returns are usually paired with bigger potential swings',
      "Risk isn't just \"bad\" — it's the trade-off accepted for growth potential",
      'Time horizon matters: more time can mean more room to ride out swings',
      "Everyone's comfort level with risk is different, and that's normal",
    ],
    minutes: 4,
  },
  {
    id: 'how-much-should-i-invest',
    title: 'How much should I invest?',
    icon: Calculator,
    hook: "There's no single right number — it depends on your income, expenses, and goals.",
    analogy: "It's less a fixed rule and more a balance, like deciding how much of your plate to fill with each dish.",
    keyPoints: [
      "Many people start with what's left after covering essentials and an emergency cushion",
      'Consistency often matters more than the exact amount',
      "Employer matching (like in a 401(k)) is often worth prioritizing first",
      'Revisiting the number as income and goals change is normal',
    ],
    minutes: 4,
  },
];

export function getLessonById(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}
