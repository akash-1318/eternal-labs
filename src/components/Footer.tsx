import React, { memo } from "react";
import { cn } from "@/lib/utils";
import {
  Settings,
  Wallet,
  Twitter,
  TrendingUp,
  Target,
  Zap,
  BarChart2,
  FileText,
  HelpCircle,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const footerItems = [
  { icon: Settings, label: "PRESET 1", active: true },
  { icon: Wallet, label: "Wallet", active: false },
  { icon: Twitter, label: "Twitter", active: false },
  { icon: Target, label: "Discover", active: false },
  { icon: Zap, label: "Pulse", active: true },
  { icon: BarChart2, label: "PnL", active: false },
];

export const Footer = memo(function Footer() {
  return (
    <footer className="sticky bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="flex items-center justify-between h-12 px-4">
        {/* Left Section */}
        <div className="flex items-center gap-1 overflow-x-auto custom-scrollbar">
          {footerItems.map((item, index) => (
            <Tooltip key={item.label}>
              <TooltipTrigger asChild>
                <Button
                  variant={item.active ? "secondary" : "ghost"}
                  size="sm"
                  className={cn(
                    "h-8 gap-1.5 text-xs whitespace-nowrap",
                    item.active && "bg-primary/10 text-primary"
                  )}
                >
                  <item.icon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>{item.label}</TooltipContent>
            </Tooltip>
          ))}
        </div>

        {/* Center - Balance */}
        <div className="flex items-center gap-2">
          <Badge
            variant="secondary"
            className="h-7 px-3 bg-primary/10 text-primary font-mono text-sm"
          >
            <Wallet className="w-3.5 h-3.5 mr-1.5" />
            $123.26
          </Badge>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          {/* Connection Status */}
          <div className="hidden md:flex items-center gap-1.5 px-2 py-1 rounded-md bg-positive/10">
            <div className="w-2 h-2 rounded-full bg-positive animate-pulse-glow" />
            <span className="text-xs text-positive">Connection is stable</span>
          </div>

          {/* Region */}
          <Button
            variant="ghost"
            size="sm"
            className="h-7 gap-1.5 text-xs hidden lg:flex"
          >
            <span>GLOBAL</span>
          </Button>

          {/* Social Links */}
          <div className="flex items-center gap-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <FileText className="w-3.5 h-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Documentation</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <HelpCircle className="w-3.5 h-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Help</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <MessageSquare className="w-3.5 h-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Discord</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <Twitter className="w-3.5 h-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Twitter</TooltipContent>
            </Tooltip>
          </div>

          {/* Docs */}
          <Button
            variant="ghost"
            size="sm"
            className="h-7 gap-1.5 text-xs hidden lg:flex"
          >
            <FileText className="w-3.5 h-3.5" />
            Docs
          </Button>
        </div>
      </div>
    </footer>
  );
});
