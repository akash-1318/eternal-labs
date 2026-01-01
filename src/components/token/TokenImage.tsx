import React, { useState, memo } from "react";
import { cn } from "@/lib/utils";

interface TokenImageProps {
  src: string;
  symbol: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  showProgress?: boolean;
  progress?: number;
}

const sizeMap = {
  sm: "w-8 h-8",
  md: "w-12 h-12",
  lg: "w-16 h-16",
};

export const TokenImage = memo(function TokenImage({
  src,
  symbol,
  size = "md",
  className,
  showProgress = false,
  progress = 0,
}: TokenImageProps) {
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const getInitials = (sym: string) => {
    return sym.substring(0, 2).toUpperCase();
  };

  const progressColor =
    progress >= 80
      ? "border-positive"
      : progress >= 50
      ? "border-warning"
      : "border-destructive";

  return (
    <div
      className={cn(
        "relative rounded-lg overflow-hidden shrink-0",
        sizeMap[size],
        showProgress && "ring-2",
        showProgress && progressColor,
        className
      )}
    >
      {!imageError ? (
        <>
          {isLoading && <div className="absolute inset-0 shimmer" />}
          <img
            src={src}
            alt={symbol}
            className={cn(
              "w-full h-full object-cover transition-opacity duration-200",
              isLoading ? "opacity-0" : "opacity-100"
            )}
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setImageError(true);
              setIsLoading(false);
            }}
          />
        </>
      ) : (
        <div className="w-full h-full bg-secondary flex items-center justify-center">
          <span className="text-xs font-bold text-muted-foreground">
            {getInitials(symbol)}
          </span>
        </div>
      )}

      {/* Progress indicator dot */}
      {showProgress && (
        <div
          className={cn(
            "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-card",
            progress >= 80
              ? "bg-positive"
              : progress >= 50
              ? "bg-warning"
              : "bg-destructive"
          )}
        />
      )}
    </div>
  );
});
