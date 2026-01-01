import React, { memo } from "react";
import { cn } from "@/lib/utils";
import {
  Users,
  Heart,
  Link2,
  Search,
  Globe,
  Twitter,
  MessageCircle,
  Lock,
  BadgeCheck,
  Music2,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DevHoldingTooltip } from "./MetricsTooltip";

interface StatIconProps {
  icon: React.ReactNode;
  value: number | string;
  label: string;
  className?: string;
}

const StatIcon = memo(function StatIcon({
  icon,
  value,
  label,
  className,
}: StatIconProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={cn(
            "flex items-center gap-0.5 text-xs text-muted-foreground",
            className
          )}
        >
          {icon}
          <span className="font-mono">{value}</span>
        </div>
      </TooltipTrigger>
      <TooltipContent side="top" className="text-xs">
        {label}
      </TooltipContent>
    </Tooltip>
  );
});

interface TokenStatsRowProps {
  holders: number;
  holdersChange: number;
  hasTwitter?: boolean;
  hasWebsite?: boolean;
  hasTelegram?: boolean;
  hasTikTok?: boolean;
  isLocked?: boolean;
  isVerified?: boolean;
  walletAddress: string;
}

export const TokenStatsRow = memo(function TokenStatsRow({
  holders,
  holdersChange,
  hasTwitter,
  hasWebsite,
  hasTelegram,
  hasTikTok,
  isLocked,
  isVerified,
  walletAddress,
}: TokenStatsRowProps) {
  const copyAddress = () => {
    navigator.clipboard.writeText(walletAddress);
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <StatIcon
        icon={<Users className="w-3 h-3" />}
        value={holders}
        label="Holders"
      />

      <StatIcon
        icon={<Heart className="w-3 h-3" />}
        value={holdersChange}
        label="Holders change"
      />

      <Tooltip>
        <TooltipTrigger asChild>
          <button
            onClick={copyAddress}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            <Link2 className="w-3 h-3" />
          </button>
        </TooltipTrigger>
        <TooltipContent side="top" className="text-xs">
          Copy contract address
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <button className="text-muted-foreground hover:text-primary transition-colors">
            <Search className="w-3 h-3" />
          </button>
        </TooltipTrigger>
        <TooltipContent side="top" className="text-xs">
          View on explorer
        </TooltipContent>
      </Tooltip>

      {hasWebsite && (
        <Tooltip>
          <TooltipTrigger asChild>
            <button className="text-muted-foreground hover:text-primary transition-colors">
              <Globe className="w-3 h-3" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="top" className="text-xs">
            Website
          </TooltipContent>
        </Tooltip>
      )}

      {hasTwitter && (
        <Tooltip>
          <TooltipTrigger asChild>
            <button className="text-muted-foreground hover:text-primary transition-colors">
              <Twitter className="w-3 h-3" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="top" className="text-xs">
            Twitter
          </TooltipContent>
        </Tooltip>
      )}

      {hasTelegram && (
        <Tooltip>
          <TooltipTrigger asChild>
            <button className="text-muted-foreground hover:text-primary transition-colors">
              <MessageCircle className="w-3 h-3" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="top" className="text-xs">
            Telegram
          </TooltipContent>
        </Tooltip>
      )}

      {hasTikTok && (
        <Tooltip>
          <TooltipTrigger asChild>
            <button className="text-muted-foreground hover:text-primary transition-colors">
              <Music2 className="w-3 h-3" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="top" className="text-xs">
            TikTok
          </TooltipContent>
        </Tooltip>
      )}

      {isLocked && (
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="text-warning">
              <Lock className="w-3 h-3" />
            </div>
          </TooltipTrigger>
          <TooltipContent side="top" className="text-xs">
            Liquidity locked
          </TooltipContent>
        </Tooltip>
      )}

      {isVerified && (
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="text-primary">
              <BadgeCheck className="w-3 h-3" />
            </div>
          </TooltipTrigger>
          <TooltipContent side="top" className="text-xs">
            Verified contract
          </TooltipContent>
        </Tooltip>
      )}
    </div>
  );
});

interface TokenMetricsRowProps {
  devHolding: number;
  devHoldingAge: string;
  top10: number;
  snipers: number;
  insiders: number;
}

export const TokenMetricsRow = memo(function TokenMetricsRow({
  devHolding,
  devHoldingAge,
  top10,
  snipers,
  insiders,
}: TokenMetricsRowProps) {
  const getDevColor = (val: number) => {
    if (val === 0) return "text-muted-foreground";
    if (val < 5) return "text-positive";
    if (val < 15) return "text-warning";
    return "text-destructive";
  };
  const getTop10Color = (val: number) => {
    if (val < 30) return "text-positive";
    if (val < 50) return "text-warning";
    return "text-destructive";
  };

  const getSnipersColor = (val: number) => {
    if (val === 0) return "text-muted-foreground";
    if (val < 3) return "text-warning";
    return "text-destructive";
  };

  const getInsidersColor = (val: number) => {
    if (val === 0) return "text-positive";
    if (val < 10) return "text-warning";
    return "text-destructive";
  };

  return (
    <div className="flex items-center gap-3 text-xs flex-wrap mt-4">
      <DevHoldingTooltip holding={devHolding} holdingAge={devHoldingAge}>
        <div
          className={cn(
            "flex items-center gap-1 cursor-help",
            getDevColor(devHolding)
          )}
        >
          <Users className="w-3 h-3" />
          <span className="font-mono">{devHolding}%</span>
        </div>
      </DevHoldingTooltip>

      <DevHoldingTooltip holding={devHolding} holdingAge={devHoldingAge}>
        <div className="flex items-center gap-1 text-muted-foreground cursor-help">
          <Heart className="w-3 h-3" />
          <span className="font-mono">{devHolding}%</span>
          <span className="text-warning">{devHoldingAge}</span>
        </div>
      </DevHoldingTooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <div
            className={cn(
              "flex items-center gap-1",
              top10 > 50 ? "text-warning" : "text-positive"
            )}
          >
            <span className="text-muted-foreground">⊕</span>
            <span className="font-mono">{top10}%</span>
          </div>
        </TooltipTrigger>
        <TooltipContent side="top" className="text-xs">
          Top 10 holders
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <div className="flex items-center gap-1 text-muted-foreground">
            <span>🔒</span>
            <span className="font-mono">{snipers}%</span>
          </div>
        </TooltipTrigger>
        <TooltipContent side="top" className="text-xs">
          Snipers
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <div
            className={cn(
              "flex items-center gap-1",
              insiders > 30 ? "text-warning" : "text-positive"
            )}
          >
            <span>👥</span>
            <span className="font-mono">{insiders}%</span>
          </div>
        </TooltipTrigger>
        <TooltipContent side="top" className="text-xs">
          Insiders
        </TooltipContent>
      </Tooltip>
    </div>
  );
});
