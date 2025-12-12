import { Token } from '@/types';

const IMAGES = ["https://avatar.vercel.sh/cat", "https://avatar.vercel.sh/dog", "https://avatar.vercel.sh/pepe"];

export const generateMockTokens = (count: number): Promise<Token[]> => {
  return new Promise((resolve) => {
    const tokens: Token[] = [];
    const statuses = ['new', 'final', 'migrated'] as const;
    for (let i = 0; i < count; i++) {
      tokens.push({
        id: `token-${i}`,
        name: `Token ${i + 1}`,
        ticker: `TKN${i}`,
        image: IMAGES[i % IMAGES.length],
        status: statuses[i % 3],
        createdAgo: Date.now(),
        badges: Math.random() > 0.5 ? ['CTO'] : [],
        socials: { twitter: true, telegram: true, website: false },
        metrics: {
          marketCap: Math.floor(Math.random() * 1000000) + 5000,
          volume24h: Math.floor(Math.random() * 50000),
          transactions: Math.floor(Math.random() * 500),
          priceChange5m: parseFloat((Math.random() * 20 - 10).toFixed(2)),
          holders: Math.floor(Math.random() * 1000),
          liquidity: 50000
        }
      });
    }
    setTimeout(() => resolve(tokens), 800);
  });
};
