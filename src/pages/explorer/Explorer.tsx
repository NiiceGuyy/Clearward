import { useSearchParams } from 'react-router-dom';
import { Container } from '@/components/ui';
import { PersonalizationBanner } from '@/components/PersonalizationBanner';
import { SearchPanel } from './SearchPanel';
import { StockDetailView } from './StockDetailView';

export function Explorer() {
  const [searchParams, setSearchParams] = useSearchParams();
  const symbol = searchParams.get('symbol');

  function selectSymbol(s: string) {
    setSearchParams({ symbol: s });
  }

  function clearSymbol() {
    setSearchParams({});
  }

  return (
    <Container className="py-10 md:py-14">
      {!symbol ? (
        <>
          <div className="mb-8 max-w-2xl">
            <h1 className="font-display text-3xl font-medium text-harbor">Stock & ETF Explorer</h1>
            <p className="mt-2 text-[15px] leading-relaxed text-slate">
              Look up a ticker or company name to see its price, key metrics explained in plain
              language, and a beginner-friendly overview.
            </p>
          </div>
          <PersonalizationBanner className="mb-6" />
          <SearchPanel onSelect={selectSymbol} autoFocus />
        </>
      ) : (
        <StockDetailView symbol={symbol} onBack={clearSymbol} />
      )}
    </Container>
  );
}
