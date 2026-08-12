import {
  Area,
  AreaChart,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as RTooltip,
  XAxis,
} from 'recharts';

/**
 * Thin, styled wrappers around Recharts so every chart in the app
 * (dashboard preview, compound-growth simulator, portfolio allocation,
 * etc.) shares one visual language instead of each feature reaching
 * for its own colors/strokes.
 */

const CHART_COLORS = {
  sage: '#16805a',
  teal: '#3f93a6',
  slate: '#a7adb8',
  brick: '#b65141',
  line: '#e4e1d9',
};

export const CHART_PALETTE = [
  CHART_COLORS.sage,
  CHART_COLORS.teal,
  '#6fae8f',
  '#7fb8c4',
  CHART_COLORS.slate,
];

interface StackedBarProps {
  data: { label: string; value: number }[];
  height?: number;
}

/**
 * A single horizontal bar divided into colored segments by
 * proportion. Deliberately not another donut — used alongside
 * `AllocationDonutChart` (Money Allocation) so the two don't compete
 * for attention with near-identical shapes; this one reads at a
 * glance without taking much vertical space.
 */
export function StackedBar({ data, height = 14 }: StackedBarProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  return (
    <div className="flex w-full overflow-hidden rounded-full bg-slate-100" style={{ height }}>
      {data.map((d, i) => (
        <div
          key={d.label}
          title={`${d.label}: ${Math.round((d.value / total) * 100)}%`}
          style={{
            width: `${(d.value / total) * 100}%`,
            background: CHART_PALETTE[i % CHART_PALETTE.length],
          }}
          className="h-full first:rounded-l-full last:rounded-r-full"
        />
      ))}
    </div>
  );
}

interface GrowthChartProps {
  data: { label: string; value: number }[];
  height?: number;
}

/** Smooth filled area chart — used for growth/trend visuals (compound growth, portfolio value over time). */
export function GrowthAreaChart({ data, height = 220 }: GrowthChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
        <defs>
          <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={CHART_COLORS.sage} stopOpacity={0.35} />
            <stop offset="100%" stopColor={CHART_COLORS.sage} stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="label"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 11, fill: '#a7adb8' }}
          interval="preserveStartEnd"
          dy={6}
        />
        <RTooltip
          contentStyle={{
            background: '#14213d',
            border: 'none',
            borderRadius: 10,
            color: '#fffefb',
            fontSize: 12,
          }}
          labelStyle={{ color: '#a7adb8' }}
          formatter={(v) => [`$${Number(v).toLocaleString()}`, 'Balance']}
        />
        <Area
          type="monotone"
          dataKey="value"
          stroke={CHART_COLORS.sage}
          strokeWidth={2.5}
          fill="url(#growthFill)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

interface LineSeriesConfig {
  key: string;
  label: string;
  color: string;
  dashed?: boolean;
}

interface ComparisonLineChartProps {
  data: Record<string, number | string | null>[];
  series: LineSeriesConfig[];
  height?: number;
  showLegend?: boolean;
}

/**
 * Multi-line comparison chart — used anywhere the app shows several
 * hypothetical scenarios side by side (different assumed return
 * rates, starting investing at different ages, nominal vs.
 * inflation-adjusted). Null values in a series simply leave a gap,
 * which is used to represent "hasn't started yet" (e.g. a later
 * start age).
 */
export function ComparisonLineChart({ data, series, height = 260, showLegend = true }: ComparisonLineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
        <XAxis
          dataKey="label"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 11, fill: '#a7adb8' }}
          interval="preserveStartEnd"
          dy={6}
        />
        <RTooltip
          contentStyle={{
            background: '#14213d',
            border: 'none',
            borderRadius: 10,
            color: '#fffefb',
            fontSize: 12,
          }}
          labelStyle={{ color: '#a7adb8' }}
          formatter={(v) => (v === null || v === undefined ? ['—', ''] : [`$${Number(v).toLocaleString()}`, ''])}
        />
        {showLegend && <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} iconType="circle" iconSize={8} />}
        {series.map((s) => (
          <Line
            key={s.key}
            type="monotone"
            dataKey={s.key}
            name={s.label}
            stroke={s.color}
            strokeWidth={2.5}
            strokeDasharray={s.dashed ? '5 4' : undefined}
            dot={false}
            connectNulls={false}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

interface AllocationChartProps {
  /** `detail` is optional extra text (e.g. a dollar amount) shown alongside the percentage on hover. */
  data: { label: string; value: number; detail?: string }[];
  height?: number;
}

/** Donut chart — used for portfolio allocation / asset mix visuals. */
export function AllocationDonutChart({ data, height = 200 }: AllocationChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="label"
          innerRadius="62%"
          outerRadius="90%"
          paddingAngle={2}
          strokeWidth={0}
        >
          {data.map((entry, i) => (
            <Cell key={entry.label} fill={CHART_PALETTE[i % CHART_PALETTE.length]} />
          ))}
        </Pie>
        <RTooltip
          contentStyle={{
            background: '#14213d',
            border: 'none',
            borderRadius: 10,
            color: '#fffefb',
            fontSize: 12,
          }}
          formatter={(v, label, item) => {
            const detail = (item?.payload as { detail?: string } | undefined)?.detail;
            return [detail ? `${v}% · ${detail}` : `${v}%`, String(label)];
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
