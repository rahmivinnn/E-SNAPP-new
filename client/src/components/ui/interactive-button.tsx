import { ReactNode } from "react";
import { Button } from "./button";
import { cn } from "@/lib/utils";

interface InteractiveButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "default" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
}

export function InteractiveButton({
  children,
  onClick,
  variant = "default",
  size = "md",
  className,
  disabled = false
}: InteractiveButtonProps) {
  return (
    <Button
      onClick={onClick}
      variant={variant}
      size={size}
      disabled={disabled}
      className={cn(
        "transition-all duration-200 transform active:scale-95 hover:scale-105",
        "shadow-md hover:shadow-lg active:shadow-sm",
        className
      )}
    >
      {children}
    </Button>
  );
}