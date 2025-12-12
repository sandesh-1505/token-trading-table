'use client';
import React, { memo, useRef, useEffect } from 'react';
import { Token } from '@/types';
import { Globe, MessageCircle } from 'lucide-react';
import { cn, formatMoney } from '@/lib/utils';

interface TokenCardProps { data: Token; }

const TokenCard = memo(({ data }: TokenCardProps) => {
  const prevPrice = useRef(data.metrics.marketCap);
  const flashClass = useRef('');

  if (data.metrics.marketCap > prevPrice.current) flashClass.current = 'animate-flash-green';
  else if (data.metrics.marketCap < prevPrice.current) flashClass.current = 'animate-flash-red';
  
  useEffect(() => { prevPrice.current = data.metrics.marketCap; }, [data.metrics.marketCap]);

  const isGreen = data.metrics.priceChange5m >= 0;

  return (
    <div 
      className={cn("group relative bg-card hover:bg-[#1a1a1a] border border-border hover:border-white/10 rounded-lg p-3 transition-all cursor-pointer select-none", flashClass.current)}
      onAnimationEnd={() => { flashClass.current = ''; }}
    >
      <div className="flex gap-3">
        <div className="relative shrink-0">
          <img src={data.image} alt={data.name} className="w-12 h-12 rounded-md object-cover bg-gray-800" />
          <div className="absolute -bottom-1 -right-1 bg-background rounded-full p-0.5">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          </div>
        </div>
        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-1.5 overflow-hidden">
              <span className="text-sm font-bold text-gray-200 truncate">{data.name}</span>
              <span className="text-xs text-muted truncate uppercase">{data.ticker}</span>
            </div>
            <span className={cn("text-sm font-bold font-mono", isGreen ? "text-success" : "text-danger")}>
              {formatMoney(data.metrics.marketCap)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-muted">
            <span className="text-gray-400">12s</span>
            <div className="flex gap-1">
              {data.socials.website && <Globe size={10} />}
              {data.socials.twitter && <MessageCircle size={10} />}
            </div>
            {data.badges.includes('CTO') && (
              <span className="px-1 bg-blue-500/10 text-blue-400 rounded text-[9px] font-bold">CTO</span>
            )}
          </div>
          <div className="grid grid-cols-4 gap-1 mt-2 pt-2 border-t border-border">
            <Stat label="Vol" value={formatMoney(data.metrics.volume24h)} />
            <Stat label="Tx" value={data.metrics.transactions} />
            <Stat label="5m" value={`${data.metrics.priceChange5m}%`} color={isGreen ? "text-success" : "text-danger"} />
            <Stat label="Hold" value={data.metrics.holders} />
          </div>
        </div>
      </div>
    </div>
  );
}, (prev, next) => prev.data === next.data);

const Stat = ({ label, value, color = "text-gray-300" }: any) => (
  <div className="flex flex-col">
    <span className="text-[9px] text-gray-600 uppercase font-bold">{label}</span>
    <span className={cn("text-[10px] font-medium font-mono", color)}>{value}</span>
  </div>
);
TokenCard.displayName = 'TokenCard';
export default TokenCard;
