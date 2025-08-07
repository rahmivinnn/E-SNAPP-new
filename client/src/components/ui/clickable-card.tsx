import { type ReactNode } from "react";
import { Card, CardContent } from "./card";
import { cn } from "@/lib/utils";

interface ClickableCardProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

export function ClickableCard({
  children,
  onClick,
  className,
  disabled = false
}: ClickableCardProps) {
  return (
    <Card
      onClick={onClick}
      className={cn(
        "cursor-pointer transition-all duration-200 transform hover:scale-105 active:scale-95",
        "hover:shadow-lg active:shadow-sm",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      <CardContent className="p-4">
        {children}
      </CardContent>
    </Card>
  );
}