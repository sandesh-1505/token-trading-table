import React, { useMemo } from 'react';
import TokenCard from './TokenCard';
import { Token } from '@/types';
import { Settings2 } from 'lucide-react';

interface ColumnProps {
  title: string;
  tokens: Token[];
  count: number;
}

export default function Column({ title, tokens, count }: ColumnProps) {
  // NEW: Sort tokens dynamically whenever they update.
  // We sort by Market Cap (descending) so big movers jump to the top.
  const sortedTokens = useMemo(() => {
    return [...tokens].sort((a, b) => b.metrics.marketCap - a.metrics.marketCap);
  }, [tokens]);

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] rounded-xl border border-border overflow-hidden">
      {/* Column Header */}
      <div className="p-3 border-b border-border flex justify-between items-center bg-[#0d0d0d]">
        <div className="flex items-center gap-2">
          <h2 className="font-bold text-sm text-gray-200">{title}</h2>
          <span className="bg-white/5 text-gray-400 text-[10px] px-1.5 py-0.5 rounded-full">{count}</span>
        </div>
        <button className="text-gray-600 hover:text-white transition-colors">
          <Settings2 size={14} />
        </button>
      </div>

      {/* Scrollable List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2 scrollbar-hide">
        {sortedTokens.map((token) => (
          <TokenCard key={token.id} data={token} />
        ))}
        {sortedTokens.length === 0 && (
          <div className="flex items-center justify-center h-20 text-xs text-gray-600">
            No active pairs
          </div>
        )}
      </div>
    </div>
  );
}
