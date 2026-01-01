"use client";

import React, { memo, useState } from "react";
import { cn } from "@/lib/utils";
import { TokenStatsRow, TokenMetricsRow } from "./TokenStats";
import { Copy, ExternalLink, Zap } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { TokenImagePopover } from "./TokenImagePopover";
import { TokenData } from "@/types/token";
import { formatMarketCap, formatVolume } from "@/lib/mockData";

interface TokenCardProps {
  token: TokenData;
  className?: string;
}

export const TokenCard = memo(function TokenCard({
  token,
  className,
}: TokenCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(token.walletAddress);
  };

  return (
    <div
      className={cn(
        "token-card group cursor-pointer animate-slide-up p-3 border-border rounded-lg relative hover:shadow-lg  transition-shadow bg-card",
        token.priceChange === "up" && "price-flash-up",
        token.priceChange === "down" && "price-flash-down",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex gap-3">
        {/* Token Image */}
        <TokenImagePopover
          src={token.imageUrl}
          symbol={token.symbol}
          size="lg"
          showProgress={token.category === "finalStretch"}
          progress={token.progress}
        />

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-foreground truncate">
                  {token.symbol}
                </span>
                <span className="text-xs text-muted-foreground truncate max-w-25">
                  {token.name}
                </span>
                {token.isVerified && (
                  <Tooltip>
                    <TooltipTrigger>
                      <span className="text-xs">🔒</span>
                    </TooltipTrigger>
                    <TooltipContent>Verified</TooltipContent>
                  </Tooltip>
                )}
              </div>

              {/* Age and Actions */}
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs font-mono text-primary font-medium">
                  {token.age}
                </span>
                <TokenStatsRow
                  holders={token.holders}
                  holdersChange={token.holdersChange}
                  hasTwitter={token.hasTwitter}
                  hasWebsite={token.hasWebsite}
                  hasTelegram={token.hasTelegram}
                  hasTikTok={token.hasTikTok}
                  isLocked={token.isLocked}
                  isVerified={token.isVerified}
                  walletAddress={token.walletAddress}
                />
              </div>
            </div>

            {/* Price Info */}
            <div className="text-right shrink-0">
              <div className="flex items-center justify-end gap-1">
                <span className="text-[10px] text-muted-foreground">MC</span>
                <span
                  className={cn(
                    "font-mono font-semibold text-sm transition-colors duration-300",
                    token.priceChange === "up" && "text-green-500",
                    token.priceChange === "down" && "text-destructive",
                    !token.priceChange && "text-token-mc"
                  )}
                >
                  {formatMarketCap(token.marketCap)}
                </span>
              </div>
              <div className="flex items-center justify-end gap-1">
                <span className="text-[10px] text-muted-foreground">V</span>
                <span className="font-mono text-xs text-foreground">
                  {formatVolume(token.volume)}
                </span>
              </div>
            </div>
          </div>

          <TokenMetricsRow
            devHolding={token.devHolding}
            devHoldingAge={token.devHoldingAge}
            top10={token.top10}
            snipers={token.snipers}
            insiders={token.insiders}
          />
        </div>
      </div>

      {/* Wallet Address */}
      <div className="mt-2 flex items-center justify-between">
        <Popover>
          <PopoverTrigger asChild>
            <button className="text-[10px] text-muted-foreground hover:text-primary transition-colors font-mono">
              {token.walletAddress}
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-3" side="bottom" align="start">
            <div className="space-y-2">
              <p className="text-xs font-medium">Contract Address</p>
              <div className="flex items-center gap-2">
                <code className="text-xs bg-muted px-2 py-1 rounded flex-1 truncate">
                  {token.walletAddress}
                </code>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6"
                  onClick={handleCopyAddress}
                >
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 h-7 text-xs"
                >
                  <ExternalLink className="w-3 h-3 mr-1" />
                  Explorer
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 h-7 text-xs"
                >
                  <Zap className="w-3 h-3 mr-1" />
                  Trade
                </Button>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {/* Metrics Row */}
      </div>

      {/* Quick Action Button on Hover */}
      <div
        className={cn(
          "absolute right-2 bottom-2 transition-all duration-200",
          isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"
        )}
      >
        <Button
          size="sm"
          className="h-7 px-3 text-xs font-medium bg-[#526fff] rounded-4xl text-primary-foreground hover:bg-[#7188ff]"
        >
          <Zap className="w-3 h-3 mr-0.5" />0 SOL
        </Button>
      </div>
    </div>
  );
});
