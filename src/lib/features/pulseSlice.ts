import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Token } from '@/types';

interface PulseState {
  tokens: Record<string, Token>;
  columns: { new: string[]; final: string[]; migrated: string[]; };
}

const initialState: PulseState = {
  tokens: {},
  columns: { new: [], final: [], migrated: [] },
};

export const pulseSlice = createSlice({
  name: 'pulse',
  initialState,
  reducers: {
    setTokens: (state, action: PayloadAction<Token[]>) => {
      const newCols = { new: [], final: [], migrated: [] } as any;
      action.payload.forEach(t => {
        state.tokens[t.id] = t;
        newCols[t.status].push(t.id);
      });
      state.columns = newCols;
    },
    updateTokenPrice: (state, action: PayloadAction<{id: string, priceChange: number, newMc: number}>) => {
      const { id, priceChange, newMc } = action.payload;
      if (state.tokens[id]) {
        state.tokens[id].metrics.priceChange5m = priceChange;
        state.tokens[id].metrics.marketCap = newMc;
      }
    }
  }
});

export const { setTokens, updateTokenPrice } = pulseSlice.actions;
export default pulseSlice.reducer;
