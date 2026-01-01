import React, { memo } from "react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ProgressBarProps {
  progress: number;
  fee: number;
  txCount: number;
  className?: string;
}

export const ProgressBar = memo(function ProgressBar({
  progress,
  fee,
  txCount,
  className,
}: ProgressBarProps) {
  const getProgressColor = (val: number) => {
    if (val >= 80) return "bg-positive";
    if (val >= 50) return "bg-warning";
    return "bg-destructive";
  };

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <span className="text-muted-foreground">F</span>
            <span className="font-mono">{fee.toFixed(3)}</span>
          </div>
        </TooltipTrigger>
        <TooltipContent side="top" className="text-xs">
          Fee rate
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <div className="flex items-center gap-1 text-xs">
            <span className="text-muted-foreground">TX</span>
            <span className="font-mono text-foreground">{txCount}</span>
          </div>
        </TooltipTrigger>
        <TooltipContent side="top" className="text-xs">
          Transaction count
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden min-w-10 max-w-15">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-500",
                getProgressColor(progress)
              )}
              style={{ width: `${progress}%` }}
            />
          </div>
        </TooltipTrigger>
        <TooltipContent side="top" className="text-xs">
          Bonding curve: {progress}%
        </TooltipContent>
      </Tooltip>
    </div>
  );
});
