import React, { memo } from "react";
import { cn } from "@/lib/utils";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

interface SimilarToken {
  symbol: string;
  name: string;
  imageUrl: string;
  age: string;
  txCount?: number;
  marketCap?: string;
}

interface TokenImagePopoverProps {
  src: string;
  symbol: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  showProgress?: boolean;
  progress?: number;
  similarTokens?: SimilarToken[];
}

const sizeMap = {
  sm: "w-8 h-8",
  md: "w-12 h-12",
  lg: "w-16 h-16",
};

// Generate mock similar tokens
const generateSimilarTokens = (symbol: string): SimilarToken[] => {
  const mockTokens: SimilarToken[] = [
    {
      symbol: "PAYAI",
      name: "PAYAI",
      imageUrl: "https://picsum.photos/seed/payai/100/100",
      age: "9mo",
      txCount: 137000,
      marketCap: "137K",
    },
    {
      symbol: "GAYADAM",
      name: "GAYADAM",
      imageUrl: "https://picsum.photos/seed/gayadam/100/100",
      age: "1y",
      marketCap: "3.71K",
    },
    {
      symbol: "PEPE",
      name: "Pepe",
      imageUrl: "https://picsum.photos/seed/pepe/100/100",
      age: "6mo",
      marketCap: "89K",
    },
  ];
  return mockTokens.slice(0, 2 + Math.floor(Math.random() * 2));
};

const SimilarTokenItem = memo(function SimilarTokenItem({
  token,
}: {
  token: SimilarToken;
}) {
  const [imageError, setImageError] = React.useState(false);

  return (
    <div className="flex items-center gap-2 p-1.5 rounded hover:bg-secondary/50 cursor-pointer transition-colors">
      <div className="w-8 h-8 rounded overflow-hidden shrink-0 bg-secondary">
        {!imageError ? (
          <img
            src={token.imageUrl}
            alt={token.symbol}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs font-bold text-muted-foreground">
            {token.symbol.substring(0, 2)}
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1">
          <span className="text-xs font-medium text-foreground truncate">
            {token.symbol}
          </span>
          <span className="text-[10px] text-muted-foreground">{token.age}</span>
        </div>
        {token.txCount && (
          <div className="text-[10px] text-muted-foreground">
            TX: {token.age}{" "}
            <span className="text-primary ml-1">{token.marketCap}</span>
          </div>
        )}
      </div>
    </div>
  );
});

export const TokenImagePopover = memo(function TokenImagePopover({
  src,
  symbol,
  size = "md",
  className,
  showProgress = false,
  progress = 0,
  similarTokens,
}: TokenImagePopoverProps) {
  const [imageError, setImageError] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  const getInitials = (sym: string) => {
    return sym.substring(0, 2).toUpperCase();
  };

  const progressColor =
    progress >= 80
      ? "border-positive"
      : progress >= 50
      ? "border-warning"
      : "border-destructive";

  const similar = similarTokens || generateSimilarTokens(symbol);

  return (
    <HoverCard openDelay={200} closeDelay={100}>
      <HoverCardTrigger asChild>
        <div
          className={cn(
            "relative rounded-lg overflow-hidden shrink-0 cursor-pointer transition-transform hover:scale-105",
            sizeMap[size],
            showProgress && "ring-2",
            showProgress && progressColor,
            className
          )}
        >
          {!imageError ? (
            <>
              {isLoading && <div className="absolute inset-0 shimmer" />}
              <img
                src={src}
                alt={symbol}
                className={cn(
                  "w-full h-full object-cover transition-opacity duration-200",
                  isLoading ? "opacity-0" : "opacity-100"
                )}
                onLoad={() => setIsLoading(false)}
                onError={() => {
                  setImageError(true);
                  setIsLoading(false);
                }}
              />
            </>
          ) : (
            <div className="w-full h-full bg-secondary flex items-center justify-center">
              <span className="text-xs font-bold text-muted-foreground">
                {getInitials(symbol)}
              </span>
            </div>
          )}

          {/* Progress indicator dot */}
          {showProgress && (
            <div
              className={cn(
                "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-card",
                progress >= 80
                  ? "bg-positive"
                  : progress >= 50
                  ? "bg-warning"
                  : "bg-destructive"
              )}
            />
          )}
        </div>
      </HoverCardTrigger>

      <HoverCardContent
        side="right"
        align="start"
        className="w-56 p-0 bg-card border-border"
        sideOffset={8}
      >
        {/* Large token image */}
        <div className="aspect-square w-full overflow-hidden rounded-t-md bg-secondary">
          {!imageError ? (
            <img
              src={src}
              alt={symbol}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-2xl font-bold text-muted-foreground">
                {getInitials(symbol)}
              </span>
            </div>
          )}
        </div>

        {/* Similar Tokens Section */}
        <div className="p-2 border-t border-border">
          <div className="text-xs text-muted-foreground mb-1.5">
            Similar Tokens
          </div>
          <div className="space-y-0.5">
            {similar.map((token, idx) => (
              <SimilarTokenItem key={`${token.symbol}-${idx}`} token={token} />
            ))}
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
});
