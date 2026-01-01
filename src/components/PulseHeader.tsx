"use client";

import React, { memo, useState } from "react";
import { cn } from "@/lib/utils";
import {
  HelpCircle,
  Bookmark,
  Maximize2,
  Volume2,
  Settings,
  ChevronDown,
  LayoutGrid,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export const PulseHeader = memo(function PulseHeader() {
  const [displayMode, setDisplayMode] = useState<"list" | "grid">("list");

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-4 py-4 border-b border-border">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-bold text-foreground">Pulse</h1>

        {/* Toggle Buttons */}
        <div className="flex items-center bg-muted rounded-lg p-0.5">
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "h-7 px-3 rounded-md",
              displayMode === "list" && "bg-primary text-primary-foreground"
            )}
            onClick={() => setDisplayMode("list")}
          >
            <LayoutGrid className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "h-7 px-3 rounded-md",
              displayMode === "grid" && "bg-primary text-primary-foreground"
            )}
            onClick={() => setDisplayMode("grid")}
          >
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Help */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <HelpCircle className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Help & Info</TooltipContent>
        </Tooltip>

        {/* Display Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-8 gap-1.5">
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="text-xs">Display</span>
              <ChevronDown className="w-3 h-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-popover border-border">
            <DropdownMenuItem className="text-sm cursor-pointer">
              Compact View
            </DropdownMenuItem>
            <DropdownMenuItem className="text-sm cursor-pointer">
              Detailed View
            </DropdownMenuItem>
            <DropdownMenuItem className="text-sm cursor-pointer">
              Cards View
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Bookmark */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Bookmark className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Bookmarks</TooltipContent>
        </Tooltip>

        {/* Fullscreen */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Maximize2 className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Fullscreen</TooltipContent>
        </Tooltip>

        {/* Sound */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Volume2 className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Sound Settings</TooltipContent>
        </Tooltip>

        {/* Settings */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Settings className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Settings</TooltipContent>
        </Tooltip>

        {/* Layout Counter */}
        <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-muted">
          <Badge variant="secondary" className="h-5 text-[10px] font-mono">
            ◎ 1
          </Badge>
          <span className="text-[10px] text-muted-foreground">=</span>
          <span className="text-xs font-mono">0</span>
        </div>
      </div>
    </div>
  );
});
