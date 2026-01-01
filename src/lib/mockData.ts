import { TokenData } from "@/types/token";

const tokenImages = [
  'https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=64&h=64&fit=crop',
  'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=64&h=64&fit=crop',
  'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=64&h=64&fit=crop',
  'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=64&h=64&fit=crop',
  'https://images.unsplash.com/photo-1516245834210-c4c142787335?w=64&h=64&fit=crop',
];

const tokenNames = [
  { symbol: 'GOLD', name: 'Gold_Cryptoz' },
  { symbol: 'EGT', name: 'Exponential Growth Tech' },
  { symbol: 'BITCOIN', name: 'The bill Btcbill' },
  { symbol: 'ZSC', name: 'ZkSession Cash' },
  { symbol: 'THINK', name: 'Roll Strategy' },
  { symbol: 'ELECTRIC', name: 'Electric Power' },
  { symbol: 'BIMP', name: 'Come Back' },
  { symbol: 'LOS', name: 'LAUNCH ON SPOONR' },
  { symbol: 'STILLUP', name: 'STILL UP' },
  { symbol: 'ETHICS', name: 'Ethics Protocol' },
  { symbol: 'AKITA', name: 'AKITA INU' },
  { symbol: 'BREEZY', name: 'Breezy' },
  { symbol: 'MANIFEST', name: '2026 will be my year' },
  { symbol: 'MOCHIBEAN', name: 'Mochi and Bean' },
  { symbol: 'REVENGER', name: 'Revenger Protocol' },
  { symbol: 'MFX', name: 'Money Flow X' },
  { symbol: 'VELO', name: 'Velo Protocol' },
  { symbol: 'TESLA', name: 'Tesla AI' },
];

const generateWalletAddress = (): string => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz123456789';
  let address = '';
  for (let i = 0; i < 4; i++) {
    address += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `${address}...${chars.charAt(Math.floor(Math.random() * chars.length))}${chars.charAt(Math.floor(Math.random() * chars.length))}${chars.charAt(Math.floor(Math.random() * chars.length))}${chars.charAt(Math.floor(Math.random() * chars.length))}`;
};

const generateAge = (category: 'new' | 'finalStretch' | 'migrated'): { age: string; ageSeconds: number } => {
  if (category === 'new') {
    const seconds = Math.floor(Math.random() * 60);
    return { age: `${seconds}s`, ageSeconds: seconds };
  } else if (category === 'finalStretch') {
    const options = ['1m', '2m', '1d', '1h', '5m'];
    const age = options[Math.floor(Math.random() * options.length)];
    return { age, ageSeconds: 60 + Math.floor(Math.random() * 3600) };
  } else {
    const seconds = Math.floor(Math.random() * 300);
    return { age: `${seconds}s`, ageSeconds: seconds };
  }
};

export const generateToken = (category: 'new' | 'finalStretch' | 'migrated', index: number): TokenData => {
  const tokenInfo = tokenNames[index % tokenNames.length];
  const { age, ageSeconds } = generateAge(category);
  
  const marketCap = category === 'new' 
    ? Math.floor(Math.random() * 10000) + 3000
    : category === 'finalStretch'
    ? Math.floor(Math.random() * 900000) + 100000
    : Math.floor(Math.random() * 500000) + 40000;

  const volume = Math.floor(marketCap * (Math.random() * 0.3 + 0.01));
  
  return {
    id: `${category}-${index}-${Date.now()}`,
    symbol: tokenInfo.symbol,
    name: tokenInfo.name,
    imageUrl: tokenImages[index % tokenImages.length],
    age,
    ageSeconds,
    walletAddress: generateWalletAddress(),
    marketCap,
    volume,
    fee: parseFloat((Math.random() * 0.1).toFixed(3)),
    txCount: Math.floor(Math.random() * 300) + 1,
    progress: category === 'finalStretch' ? Math.floor(Math.random() * 30) + 70 : Math.floor(Math.random() * 100),
    holders: Math.floor(Math.random() * 200) + 1,
    holdersChange: Math.floor(Math.random() * 30) - 5,
    devHolding: Math.floor(Math.random() * 20),
    devHoldingAge: ['DS', '1y', '2h', '33m', '5mo', '17d', '11d', '22d', '14h', '4m', '36m', '12m'][Math.floor(Math.random() * 12)],
    top10: Math.floor(Math.random() * 100),
    snipers: Math.floor(Math.random() * 10),
    insiders: Math.floor(Math.random() * 100),
    hasTwitter: Math.random() > 0.5,
    hasWebsite: Math.random() > 0.5,
    hasTelegram: Math.random() > 0.6,
    hasTikTok: Math.random() > 0.8,
    isLocked: Math.random() > 0.7,
    isVerified: Math.random() > 0.8,
    priceChange: null,
    category,
  };
};

export const generateTokenList = (category: 'new' | 'finalStretch' | 'migrated', count: number): TokenData[] => {
  return Array.from({ length: count }, (_, i) => generateToken(category, i));
};

export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return `$${(num / 1000000).toFixed(1)}M`;
  } else if (num >= 1000) {
    return `$${(num / 1000).toFixed(num >= 10000 ? 0 : 1)}K`;
  }
  return `$${num}`;
};

export const formatMarketCap = (num: number): string => {
  if (num >= 1000000) {
    return `$${(num / 1000000).toFixed(2)}M`;
  } else if (num >= 1000) {
    return `$${(num / 1000).toFixed(num >= 100000 ? 0 : 1)}K`;
  }
  return `$${num}`;
};

export const formatVolume = (num: number): string => {
  if (num >= 1000000) {
    return `$${(num / 1000000).toFixed(1)}M`;
  } else if (num >= 1000) {
    return `$${(num / 1000).toFixed(0)}K`;
  }
  return `$${num}`;
};
