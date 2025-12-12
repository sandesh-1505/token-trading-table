'use client';
import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/lib/store';
import { setTokens, updateTokenPrice } from '@/lib/features/pulseSlice';
import Column from '@/components/pulse/Column';
import { generateMockTokens } from '@/lib/mock-data';

export default function PulsePage() {
  const dispatch = useDispatch();
  const { tokens, columns } = useSelector((state: RootState) => state.pulse);
  const { data, isLoading } = useQuery({ queryKey: ['initial-tokens'], queryFn: async () => generateMockTokens(30) });

  useEffect(() => { if (data) dispatch(setTokens(data)); }, [data, dispatch]);

  useEffect(() => {
    if (isLoading) return;
    const interval = setInterval(() => {
      const allIds = Object.keys(tokens);
      if (allIds.length === 0) return;
      const randomId = allIds[Math.floor(Math.random() * allIds.length)];
      const current = tokens[randomId];
      if(!current) return;
      const change = (Math.random() * 4) - 2;
      dispatch(updateTokenPrice({
        id: randomId,
        priceChange: parseFloat((current.metrics.priceChange5m + change).toFixed(2)),
        newMc: current.metrics.marketCap * (1 + change / 100)
      }));
    }, 200);
    return () => clearInterval(interval);
  }, [tokens, isLoading, dispatch]);

  return (
    <main className="h-screen flex flex-col bg-background text-white overflow-hidden font-sans">
      <header className="h-14 border-b border-border flex items-center px-4 justify-between bg-background shrink-0">
        <div className="flex items-center gap-6">
          <div className="font-bold text-lg tracking-tight">AXIOM</div>
          <nav className="flex gap-4 text-sm font-medium text-gray-400">
            <span className="text-white">Pulse</span>
            <span className="hover:text-white cursor-pointer">Discover</span>
          </nav>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 rounded-full border border-green-500/20">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
          <span className="text-xs font-bold text-green-500">Live</span>
        </div>
      </header>
      <div className="flex-1 p-4 grid grid-cols-1 lg:grid-cols-3 gap-4 min-h-0">
        <Column title="New Pairs" tokens={columns.new.map(id => tokens[id])} count={columns.new.length} />
        <Column title="Final Stretch" tokens={columns.final.map(id => tokens[id])} count={columns.final.length} />
        <Column title="Migrated" tokens={columns.migrated.map(id => tokens[id])} count={columns.migrated.length} />
      </div>
    </main>
  );
}
