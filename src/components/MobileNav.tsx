import React, { memo } from "react";
import { cn } from "@/lib/utils";
import { TrendingUp, Target, Zap, BarChart2, User } from "lucide-react";

const navItems = [
  { icon: TrendingUp, label: "Trending", href: "#", active: false },
  { icon: Target, label: "Track", href: "#", active: false },
  { icon: Zap, label: "Pulse", href: "#", active: true },
  { icon: BarChart2, label: "Perpetuals", href: "#", active: false },
  { icon: User, label: "Account", href: "#", active: false },
];

export const MobileNav = memo(function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={cn(
              "flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors",
              item.active ? "text-primary" : "text-muted-foreground"
            )}
          >
            <item.icon
              className={cn("w-5 h-5", item.active && "text-primary")}
            />
            <span
              className={cn(
                "text-[10px] font-medium",
                item.active && "text-primary"
              )}
            >
              {item.label}
            </span>
          </a>
        ))}
      </div>
    </nav>
  );
});
