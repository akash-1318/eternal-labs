import { useState, useEffect, useCallback, useRef } from 'react';
import { TokenData, SortOption } from '@/types/token';
import { generateTokenList, generateToken } from '@/lib/mockData';

interface UseTokenDataReturn {
  tokens: TokenData[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
}

export const useTokenData = (
  category: 'new' | 'finalStretch' | 'migrated',
  initialCount: number = 5
): UseTokenDataReturn => {
  const [tokens, setTokens] = useState<TokenData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const priceUpdateRef = useRef<NodeJS.Timeout | null>(null);

  const sortTokens = useCallback((tokenList: TokenData[], sort: SortOption): TokenData[] => {
    return [...tokenList].sort((a, b) => {
      switch (sort) {
        case 'newest':
          return a.ageSeconds - b.ageSeconds;
        case 'oldest':
          return b.ageSeconds - a.ageSeconds;
        case 'mcHigh':
          return b.marketCap - a.marketCap;
        case 'mcLow':
          return a.marketCap - b.marketCap;
        case 'volumeHigh':
          return b.volume - a.volume;
        case 'volumeLow':
          return a.volume - b.volume;
        default:
          return 0;
      }
    });
  }, []);

  const fetchTokens = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 800));
      const newTokens = generateTokenList(category, initialCount);
      setTokens(sortTokens(newTokens, sortBy));
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch tokens'));
    } finally {
      setIsLoading(false);
    }
  }, [category, initialCount, sortBy, sortTokens]);

  // Initial fetch
  useEffect(() => {
    fetchTokens();
  }, []);

  // Sort tokens when sortBy changes
  useEffect(() => {
    if (tokens.length > 0) {
      setTokens(prev => sortTokens(prev, sortBy));
    }
  }, [sortBy, sortTokens]);

  // Simulate WebSocket: Add new tokens periodically
  useEffect(() => {
    if (category === 'new') {
      intervalRef.current = setInterval(() => {
        const newToken = generateToken(category, Math.floor(Math.random() * 10));
        setTokens(prev => {
          const updated = [newToken, ...prev.slice(0, 9)];
          return sortTokens(updated, sortBy);
        });
      }, 5000 + Math.random() * 5000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [category, sortBy, sortTokens]);

  // Simulate real-time price updates
  useEffect(() => {
    priceUpdateRef.current = setInterval(() => {
      setTokens(prev => {
        const randomIndex = Math.floor(Math.random() * prev.length);
        return prev.map((token, index) => {
          if (index === randomIndex) {
            const change = (Math.random() - 0.5) * 0.1;
            const newMc = Math.max(1000, token.marketCap * (1 + change));
            const newVolume = Math.max(100, token.volume * (1 + change * 0.5));
            return {
              ...token,
              marketCap: Math.floor(newMc),
              volume: Math.floor(newVolume),
              priceChange: change > 0 ? 'up' : 'down',
            };
          }
          return { ...token, priceChange: null };
        });
      });
    }, 2000 + Math.random() * 2000);

    return () => {
      if (priceUpdateRef.current) {
        clearInterval(priceUpdateRef.current);
      }
    };
  }, []);

  return {
    tokens,
    isLoading,
    error,
    refetch: fetchTokens,
    sortBy,
    setSortBy,
  };
};
