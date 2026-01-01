"use client";

import React, { memo, useState } from "react";
import { cn } from "@/lib/utils";
import { TokenColumn } from "@/components/token/TokenColumn";
import { useTokenData } from "@/hooks/useTokenData";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface PulseViewProps {
  className?: string;
}

export const PulseView = memo(function PulseView({
  className,
}: PulseViewProps) {
  const [activeTab, setActiveTab] = useState<
    "new" | "finalStretch" | "migrated"
  >("new");

  const newPairs = useTokenData("new", 5);
  const finalStretch = useTokenData("finalStretch", 5);
  const migrated = useTokenData("migrated", 5);

  return (
    <div className={cn("flex flex-col h-full", className)}>
      {/* Mobile Tabs */}
      <div className="md:hidden">
        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as typeof activeTab)}
        >
          <TabsList className="w-full grid grid-cols-3 bg-muted h-10">
            <TabsTrigger
              value="new"
              className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              New Pairs
            </TabsTrigger>
            <TabsTrigger
              value="finalStretch"
              className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Final Stretch
            </TabsTrigger>
            <TabsTrigger
              value="migrated"
              className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Migrated
            </TabsTrigger>
          </TabsList>

          <TabsContent value="new" className="mt-0">
            <TokenColumn
              title="New Pairs"
              tokens={newPairs.tokens}
              isLoading={newPairs.isLoading}
              error={newPairs.error}
              sortBy={newPairs.sortBy}
              onSortChange={newPairs.setSortBy}
              category="new"
            />
          </TabsContent>

          <TabsContent value="finalStretch" className="mt-0">
            <TokenColumn
              title="Final Stretch"
              tokens={finalStretch.tokens}
              isLoading={finalStretch.isLoading}
              error={finalStretch.error}
              sortBy={finalStretch.sortBy}
              onSortChange={finalStretch.setSortBy}
              category="finalStretch"
            />
          </TabsContent>

          <TabsContent value="migrated" className="mt-0">
            <TokenColumn
              title="Migrated"
              tokens={migrated.tokens}
              isLoading={migrated.isLoading}
              error={migrated.error}
              sortBy={migrated.sortBy}
              onSortChange={migrated.setSortBy}
              category="migrated"
            />
          </TabsContent>
        </Tabs>
      </div>

      {/* Desktop Three Column Layout */}
      <div className="hidden md:grid md:grid-cols-3 gap-0 flex-1 divide-x divide-border">
        <TokenColumn
          title="New Pairs"
          tokens={newPairs.tokens}
          isLoading={newPairs.isLoading}
          error={newPairs.error}
          sortBy={newPairs.sortBy}
          onSortChange={newPairs.setSortBy}
          category="new"
        />

        <TokenColumn
          title="Final Stretch"
          tokens={finalStretch.tokens}
          isLoading={finalStretch.isLoading}
          error={finalStretch.error}
          sortBy={finalStretch.sortBy}
          onSortChange={finalStretch.setSortBy}
          category="finalStretch"
        />

        <TokenColumn
          title="Migrated"
          tokens={migrated.tokens}
          isLoading={migrated.isLoading}
          error={migrated.error}
          sortBy={migrated.sortBy}
          onSortChange={migrated.setSortBy}
          category="migrated"
        />
      </div>
    </div>
  );
});
