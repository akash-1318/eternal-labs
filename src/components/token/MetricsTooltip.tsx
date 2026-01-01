import React, { memo, ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

interface MetricDetail {
  label: string;
  value: string | number;
  description?: string;
  color?: string;
}

interface MetricsTooltipProps {
  children: ReactNode;
  title: string;
  description: string;
  details?: MetricDetail[];
  riskLevel?: "low" | "medium" | "high" | "none";
  side?: "top" | "bottom" | "left" | "right";
}

export const MetricsTooltip = memo(function MetricsTooltip({
  children,
  title,
  description,
  details,
  riskLevel = "none",
  side = "top",
}: MetricsTooltipProps) {
  const riskColors = {
    low: "text-positive",
    medium: "text-warning",
    high: "text-destructive",
    none: "text-muted-foreground",
  };

  const riskBadgeColors = {
    low: "bg-positive/20 text-positive",
    medium: "bg-warning/20 text-warning",
    high: "bg-destructive/20 text-destructive",
    none: "",
  };

  return (
    <HoverCard openDelay={100} closeDelay={50}>
      <HoverCardTrigger asChild>{children}</HoverCardTrigger>

      <HoverCardContent
        side={side}
        align="center"
        className="w-64 p-3 bg-card border-border"
        sideOffset={8}
      >
        <div className="space-y-2">
          {/* Header with title and risk badge */}
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-foreground">{title}</h4>
            {riskLevel !== "none" && (
              <span
                className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded font-medium uppercase",
                  riskBadgeColors[riskLevel]
                )}
              >
                {riskLevel} risk
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-xs text-muted-foreground leading-relaxed">
            {description}
          </p>

          {/* Detailed metrics */}
          {details && details.length > 0 && (
            <div className="pt-2 border-t border-border space-y-1.5">
              {details.map((detail, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="text-muted-foreground">{detail.label}</span>
                  <span
                    className={cn(
                      "font-mono font-medium",
                      detail.color || "text-foreground"
                    )}
                  >
                    {detail.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </HoverCardContent>
    </HoverCard>
  );
});

// Pre-configured metric tooltips for common use cases
interface DevHoldingTooltipProps {
  children: ReactNode;
  holding: number;
  holdingAge: string;
}

export const DevHoldingTooltip = memo(function DevHoldingTooltip({
  children,
  holding,
  holdingAge,
}: DevHoldingTooltipProps) {
  const riskLevel =
    holding === 0
      ? "low"
      : holding < 5
      ? "low"
      : holding < 15
      ? "medium"
      : "high";

  return (
    <MetricsTooltip
      title="Developer Holdings"
      description="Percentage of total supply held by the token developer. High dev holdings may indicate risk of dumps."
      riskLevel={riskLevel}
      details={[
        {
          label: "Current Holding",
          value: `${holding}%`,
          color:
            holding < 5
              ? "text-positive"
              : holding < 15
              ? "text-warning"
              : "text-destructive",
        },
        { label: "Holding Duration", value: holdingAge, color: "text-primary" },
      ]}
    >
      {children}
    </MetricsTooltip>
  );
});

interface Top10TooltipProps {
  children: ReactNode;
  percentage: number;
}

export const Top10Tooltip = memo(function Top10Tooltip({
  children,
  percentage,
}: Top10TooltipProps) {
  const riskLevel =
    percentage < 30 ? "low" : percentage < 50 ? "medium" : "high";

  return (
    <MetricsTooltip
      title="Top 10 Holders"
      description="Combined percentage of tokens held by the top 10 wallets. Higher concentration may indicate whale manipulation risk."
      riskLevel={riskLevel}
      details={[
        {
          label: "Concentration",
          value: `${percentage}%`,
          color:
            percentage < 30
              ? "text-positive"
              : percentage < 50
              ? "text-warning"
              : "text-destructive",
        },
        { label: "Healthy Range", value: "< 30%", color: "text-positive" },
      ]}
    >
      {children}
    </MetricsTooltip>
  );
});

interface SnipersTooltipProps {
  children: ReactNode;
  count: number;
}

export const SnipersTooltip = memo(function SnipersTooltip({
  children,
  count,
}: SnipersTooltipProps) {
  const riskLevel = count === 0 ? "low" : count < 3 ? "medium" : "high";

  return (
    <MetricsTooltip
      title="Snipers Detected"
      description="Number of wallets that bought tokens within the first few blocks. Snipers often dump quickly after launch."
      riskLevel={riskLevel}
      details={[
        {
          label: "Sniper Count",
          value: `${count}%`,
          color:
            count === 0
              ? "text-positive"
              : count < 3
              ? "text-warning"
              : "text-destructive",
        },
        {
          label: "First Block Buys",
          value: count,
          color: "text-muted-foreground",
        },
      ]}
    >
      {children}
    </MetricsTooltip>
  );
});

interface InsidersTooltipProps {
  children: ReactNode;
  percentage: number;
}

export const InsidersTooltip = memo(function InsidersTooltip({
  children,
  percentage,
}: InsidersTooltipProps) {
  const riskLevel =
    percentage === 0 ? "low" : percentage < 10 ? "medium" : "high";

  return (
    <MetricsTooltip
      title="Insider Holdings"
      description="Percentage held by wallets connected to the developer or team. High insider holdings may indicate coordinated selling."
      riskLevel={riskLevel}
      details={[
        {
          label: "Insider %",
          value: `${percentage}%`,
          color:
            percentage === 0
              ? "text-positive"
              : percentage < 10
              ? "text-warning"
              : "text-destructive",
        },
        {
          label: "Connected Wallets",
          value: Math.ceil(percentage / 5),
          color: "text-muted-foreground",
        },
      ]}
    >
      {children}
    </MetricsTooltip>
  );
});
