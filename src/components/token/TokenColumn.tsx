import React, { memo, useState } from "react";
import { cn } from "@/lib/utils";
import { TokenData, SortOption } from "@/types/token";
import { TokenCard } from "./TokenCard";
import { TokenColumnSkeleton } from "./TokenCardSkeleton";
import {
  ChevronDown,
  SlidersHorizontal,
  ArrowUpDown,
  Sparkles,
  Clock,
  Rocket,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface TokenColumnProps {
  title: string;
  tokens: TokenData[];
  isLoading: boolean;
  error: Error | null;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  category: "new" | "finalStretch" | "migrated";
  className?: string;
}

const categoryIcons = {
  new: Sparkles,
  finalStretch: Clock,
  migrated: Rocket,
};

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "mcHigh", label: "Market Cap High" },
  { value: "mcLow", label: "Market Cap Low" },
  { value: "volumeHigh", label: "Volume High" },
  { value: "volumeLow", label: "Volume Low" },
];

export const TokenColumn = memo(function TokenColumn({
  title,
  tokens,
  isLoading,
  error,
  sortBy,
  onSortChange,
  category,
  className,
}: TokenColumnProps) {
  const [selectedPreset, setSelectedPreset] = useState<
    "P1" | "P2" | "P3" | null
  >(null);
  const Icon = categoryIcons[category];

  return (
    <div className={cn("flex flex-col h-full min-w-0", className)}>
      {/* Column Header */}
      <div className="flex items-center justify-between px-2 py-3 border-b border-border sticky top-0 bg-background z-10">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-foreground">{title}</h2>
        </div>

        <div className="flex items-center gap-1">
          {/* Count Badge */}
          <Badge
            variant="secondary"
            className="h-5 px-1.5 text-[10px] font-mono bg-muted"
          >
            <ArrowUpDown className="w-2.5 h-2.5 mr-1" />
            {tokens.length}
          </Badge>

          {/* Sort Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <SlidersHorizontal className="w-3.5 h-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-40 bg-popover border-border"
            >
              {sortOptions.map((option) => (
                <DropdownMenuItem
                  key={option.value}
                  onClick={() => onSortChange(option.value)}
                  className={cn(
                    "text-xs cursor-pointer",
                    sortBy === option.value &&
                      "bg-accent text-accent-foreground"
                  )}
                >
                  {option.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Preset Buttons */}
          <div className="flex items-center gap-0.5 ml-1">
            {(["P1", "P2", "P3"] as const).map((preset) => (
              <Button
                key={preset}
                variant={selectedPreset === preset ? "default" : "ghost"}
                size="sm"
                className={cn(
                  "h-5 w-6 text-[10px] font-medium px-0",
                  selectedPreset === preset
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
                onClick={() =>
                  setSelectedPreset(selectedPreset === preset ? null : preset)
                }
              >
                {preset}
              </Button>
            ))}
          </div>

          {/* Settings */}
          <Button variant="ghost" size="icon" className="h-6 w-6">
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {/* Token List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-2 max-h-[70vh]">
        {isLoading ? (
          <TokenColumnSkeleton />
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <p className="text-sm text-destructive mb-2">
              Failed to load tokens
            </p>
            <p className="text-xs text-muted-foreground">{error.message}</p>
          </div>
        ) : tokens.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Icon className="w-8 h-8 text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">No tokens found</p>
          </div>
        ) : (
          tokens.map((token) => <TokenCard key={token.id} token={token} />)
        )}
      </div>
    </div>
  );
});
