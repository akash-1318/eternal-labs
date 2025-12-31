"use client";

import React, { memo, useState } from "react";
import { cn } from "@/lib/utils";
import { Search, Bell, Star, ChevronDown, Wallet, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { label: "Discover", href: "#", active: false },
  { label: "Pulse", href: "#", active: true },
  { label: "Trackers", href: "#", active: false },
  { label: "Perpetuals", href: "#", active: false },
  { label: "Yield", href: "#", active: false },
  { label: "Vision", href: "#", active: false },
  { label: "Portfolio", href: "#", active: false },
  { label: "Rewards", href: "#", active: false },
];

export const Header = memo(function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="flex items-center justify-between h-14 px-4">
        {/* Logo */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">
                ▲
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={cn(
                  "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
                  item.active
                    ? "text-[#526fff]"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <div
            className={cn(
              "hidden md:flex items-center transition-all duration-200",
              isSearchOpen ? "w-64" : "w-10"
            )}
          >
            {isSearchOpen ? (
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search tokens..."
                  className="pl-9 pr-8 h-9 bg-muted border-border"
                  autoFocus
                  onBlur={() => setIsSearchOpen(false)}
                />
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                </button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(true)}
              >
                <Search className="w-4 h-4" />
              </Button>
            )}
          </div>

          {/* Chain Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="h-8 gap-1.5 hidden sm:flex"
              >
                <div className="w-4 h-4 bg-primary rounded-full" />
                <span className="text-xs font-medium">SOL</span>
                <ChevronDown className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="bg-popover border-border"
            >
              <DropdownMenuItem className="text-sm cursor-pointer">
                <div className="w-4 h-4 bg-primary rounded-full mr-2" />
                Solana (SOL)
              </DropdownMenuItem>
              <DropdownMenuItem className="text-sm cursor-pointer">
                <div className="w-4 h-4 bg-blue-500 rounded-full mr-2" />
                Ethereum (ETH)
              </DropdownMenuItem>
              <DropdownMenuItem className="text-sm cursor-pointer">
                <div className="w-4 h-4 bg-yellow-500 rounded-full mr-2" />
                BSC (BNB)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Deposit Button */}
          <Button
            size="sm"
            className="h-8 px-4 bg-[#526fff] rounded-4xl text-primary-foreground hover:bg-[#7188ff] hidden sm:flex"
          >
            Deposit
          </Button>

          {/* Star */}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 hidden sm:flex"
          >
            <Star className="w-4 h-4" />
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Bell className="w-4 h-4" />
          </Button>

          {/* Wallet */}
          <div className="hidden sm:flex items-center gap-2 px-2 py-1 rounded-md bg-muted">
            <Badge variant="secondary" className="h-5 text-[10px] font-mono">
              ◎ 0
            </Badge>
            <Badge variant="secondary" className="h-5 text-[10px] font-mono">
              💎 0
            </Badge>
          </div>

          {/* Avatar */}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full bg-primary text-primary-foreground hidden sm:flex"
          >
            <span className="text-xs font-bold">3D</span>
          </Button>

          {/* Profile */}
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Wallet className="w-4 h-4" />
          </Button>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <nav className="lg:hidden border-t border-border p-4 bg-background animate-fade-in">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-md transition-colors text-center",
                  item.active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
});
