import { useMemo, useState } from 'react';
import { DollarSign, Search } from 'lucide-react';
import { CurrencyField, Input, Label, Modal } from '@/components/ui';
import { cn } from '@/lib/cn';
import { resolveTickerInput, searchKnownTickers } from '@/lib/portfolio/tickerResolution';
import { getCurrentPrice } from '@/lib/portfolio/holdingValue';
import { formatCurrency } from '@/lib/finance';
import { usePortfolioStore } from '@/store/usePortfolioStore';

interface AddInvestmentModalProps {
  open: boolean;
  onClose: () => void;
}

export function AddInvestmentModal({ open, onClose }: AddInvestmentModalProps) {
  const addHolding = usePortfolioStore((s) => s.addHolding);
  const [query, setQuery] = useState('');
  const [shares, setShares] = useState<number | ''>('');
  const [dollarAmount, setDollarAmount] = useState(0);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = useMemo(() => (showSuggestions ? searchKnownTickers(query) : []), [query, showSuggestions]);
  const resolved = useMemo(() => (query.trim() ? resolveTickerInput(query) : null), [query]);

  // Cash and unrecognized symbols have no mock price to multiply
  // against, so those still use a direct dollar amount. Everything
  // else in our mock ticker universe is priced automatically.
  const usesShares = resolved?.known && resolved.assetClass !== 'cash';
  const currentPrice = resolved ? getCurrentPrice(resolved.symbol) : null;
  const previewValue = usesShares && typeof shares === 'number' && currentPrice ? shares * currentPrice : null;

  function reset() {
    setQuery('');
    setShares('');
    setDollarAmount(0);
  }

  function handleSubmit() {
    if (!resolved) return;
    if (usesShares) {
      if (typeof shares !== 'number' || shares <= 0) return;
      addHolding({ symbol: resolved.symbol, name: resolved.name, assetClass: resolved.assetClass, sector: resolved.sector, shares });
    } else {
      if (dollarAmount <= 0) return;
      addHolding({ symbol: resolved.symbol, name: resolved.name, assetClass: resolved.assetClass, sector: resolved.sector, dollarValue: dollarAmount });
    }
    reset();
    onClose();
  }

  const canSubmit = resolved && (usesShares ? typeof shares === 'number' && shares > 0 : dollarAmount > 0);

  return (
    <Modal
      open={open}
      onClose={() => {
        reset();
        onClose();
      }}
      title="Add an investment"
    >
      <p className="mb-5 text-sm text-slate">
        Search a ticker (or "Cash"). For tickers we track a price for, just enter shares — we'll
        calculate the current value for you.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
      <div className="relative">
        <Label htmlFor="ticker-search">Ticker</Label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300" aria-hidden="true" />
          <input
            id="ticker-search"
            type="text"
            placeholder="e.g. VOO, AAPL, or Cash"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value.toUpperCase());
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 120)}
            className="w-full rounded-[var(--radius-sm)] border border-line bg-paper-100 py-2.5 pl-10 pr-4 text-harbor placeholder:text-slate-300 transition-colors focus:border-sage focus:outline-none"
          />
        </div>

        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute z-10 mt-1.5 max-h-64 w-full overflow-y-auto rounded-[var(--radius-sm)] border border-line bg-paper-100 shadow-[var(--shadow-lift)]">
            {suggestions.map((s) => (
              <button
                key={s.symbol}
                type="button"
                onMouseDown={() => {
                  setQuery(s.symbol);
                  setShowSuggestions(false);
                }}
                className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm hover:bg-sage-50"
              >
                <span className="font-medium text-harbor">{s.symbol}</span>
                <span className="truncate pl-3 text-slate-300">{s.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {resolved && !resolved.known && resolved.assetClass !== 'cash' && (
        <p className="mt-2 text-xs text-teal-600">
          We don't track a live price for "{resolved.symbol}" — enter its dollar value directly.
        </p>
      )}

      {usesShares ? (
        <div className="mt-5">
          <Label htmlFor="shares-input">Shares</Label>
          <Input
            id="shares-input"
            type="number"
            min={0}
            step="any"
            inputMode="decimal"
            placeholder="0"
            value={shares}
            onChange={(e) => setShares(e.target.value === '' ? '' : Number(e.target.value))}
            className="font-figures"
          />
          <p className="mt-2 text-sm text-slate">
            {currentPrice !== null && (
              <>
                Current mock price: <span className="font-figures font-medium text-harbor">{formatCurrency(currentPrice, { precise: true })}</span> / share
              </>
            )}
          </p>
          {previewValue !== null && (
            <p className="mt-1 font-figures text-lg font-medium text-sage-600">= {formatCurrency(previewValue)}</p>
          )}
        </div>
      ) : (
        <CurrencyField label="Dollar amount" value={dollarAmount} onChange={setDollarAmount} className="mt-5" />
      )}

      <button
        type="submit"
        disabled={!canSubmit}
        className={cn(
          'mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-sage px-5 py-2.5 text-[15px] font-medium text-paper-100 transition-colors hover:bg-sage-600',
          !canSubmit && 'opacity-50',
        )}
      >
        <DollarSign className="h-4 w-4" aria-hidden="true" />
        Add investment
      </button>
      </form>
    </Modal>
  );
}
