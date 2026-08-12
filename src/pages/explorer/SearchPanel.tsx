import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { Card } from '@/components/ui';
import { searchTicker } from '@/services/marketData';
import type { TickerSearchResult } from '@/services/marketData/types';

const POPULAR_SYMBOLS = ['AAPL', 'MSFT', 'NVDA', 'AMZN', 'GOOGL', 'TSLA', 'VOO', 'VTI', 'BND'];

interface SearchPanelProps {
  onSelect: (symbol: string) => void;
  autoFocus?: boolean;
}

export function SearchPanel({ onSelect, autoFocus }: SearchPanelProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<TickerSearchResult[]>([]);
  const [popular, setPopular] = useState<TickerSearchResult[]>([]);

  useEffect(() => {
    let active = true;
    searchTicker('').then((all) => {
      if (!active) return;
      setPopular(
        POPULAR_SYMBOLS.map((s) => all.find((t) => t.symbol === s)).filter((t): t is TickerSearchResult => Boolean(t)),
      );
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    if (!query.trim()) {
      setResults([]);
      return;
    }
    searchTicker(query).then((r) => {
      if (active) setResults(r);
    });
    return () => {
      active = false;
    };
  }, [query]);

  return (
    <div>
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300" aria-hidden="true" />
        <input
          type="text"
          autoFocus={autoFocus}
          placeholder="Search a ticker or company name — e.g. AAPL or Apple"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-[var(--radius-md)] border border-line bg-paper-100 py-3.5 pl-11 pr-4 text-[15px] text-harbor placeholder:text-slate-300 transition-colors focus:border-sage focus:outline-none"
        />
      </div>

      {query.trim() ? (
        <Card className="mt-3 divide-y divide-line p-0">
          {results.length === 0 ? (
            <p className="px-5 py-6 text-center text-sm text-slate">No matches in our ticker universe yet.</p>
          ) : (
            results.map((r) => (
              <button
                key={r.symbol}
                type="button"
                onClick={() => onSelect(r.symbol)}
                className="flex w-full items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-sage-50"
              >
                <span className="font-medium text-harbor">{r.symbol}</span>
                <span className="truncate pl-3 text-sm text-slate-300">{r.name}</span>
              </button>
            ))
          )}
        </Card>
      ) : (
        popular.length > 0 && (
          <div className="mt-6">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.08em] text-slate">Popular searches</p>
            <div className="flex flex-wrap gap-2">
              {popular.map((t) => (
                <button
                  key={t.symbol}
                  type="button"
                  onClick={() => onSelect(t.symbol)}
                  className="rounded-full border border-line bg-paper-100 px-4 py-2 text-sm font-medium text-harbor transition-colors hover:border-sage hover:bg-sage-50"
                >
                  {t.symbol}
                </button>
              ))}
            </div>
          </div>
        )
      )}
    </div>
  );
}
