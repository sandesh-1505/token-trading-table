export type TokenStatus = 'new' | 'final' | 'migrated';
export interface TokenMetrics {
  marketCap: number;
  volume24h: number;
  transactions: number;
  priceChange5m: number;
  holders: number;
  liquidity: number;
}
export interface Token {
  id: string;
  name: string;
  ticker: string;
  image: string;
  status: TokenStatus;
  createdAgo: number;
  metrics: TokenMetrics;
  badges: string[];
  socials: { twitter: boolean; telegram: boolean; website: boolean };
}
