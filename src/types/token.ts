export interface TokenData {
  id: string;
  symbol: string;
  name: string;
  imageUrl: string;
  age: string;
  ageSeconds: number;
  walletAddress: string;
  marketCap: number;
  volume: number;
  fee: number;
  txCount: number;
  progress: number;
  holders: number;
  holdersChange: number;
  devHolding: number;
  devHoldingAge: string;
  top10: number;
  snipers: number;
  insiders: number;
  hasTwitter?: boolean;
  hasWebsite?: boolean;
  hasTelegram?: boolean;
  hasTikTok?: boolean;
  isLocked?: boolean;
  isVerified?: boolean;
  priceChange?: 'up' | 'down' | null;
  category: 'new' | 'finalStretch' | 'migrated';
}

export interface ColumnConfig {
  id: string;
  title: string;
  category: 'new' | 'finalStretch' | 'migrated';
}

export type SortOption = 'newest' | 'oldest' | 'mcHigh' | 'mcLow' | 'volumeHigh' | 'volumeLow';

export interface FilterState {
  sortBy: SortOption;
  preset: 'P1' | 'P2' | 'P3' | null;
  minMc?: number;
  maxMc?: number;
}
