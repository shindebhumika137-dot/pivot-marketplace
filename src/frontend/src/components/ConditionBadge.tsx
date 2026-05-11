import { Heart, Shield, Sparkles } from "lucide-react";
import type { ConditionBadge as ConditionBadgeType } from "../types";

interface ConditionBadgeProps {
  condition: ConditionBadgeType;
  size?: "sm" | "md";
  className?: string;
}

const conditionConfig: Record<
  ConditionBadgeType,
  {
    icon: React.ElementType;
    label: string;
    cls: string;
  }
> = {
  Sparkling: {
    icon: Sparkles,
    label: "Sparkling",
    cls: "badge-condition badge-sparkling",
  },
  "Well-Loved": {
    icon: Heart,
    label: "Well-Loved",
    cls: "badge-condition badge-wellloved",
  },
  "Battle-Scarred": {
    icon: Shield,
    label: "Battle-Scarred",
    cls: "badge-condition badge-battlescarred",
  },
};

export function ConditionBadge({
  condition,
  size = "md",
  className = "",
}: ConditionBadgeProps) {
  const config = conditionConfig[condition];
  const Icon = config.icon;
  const iconSize = size === "sm" ? 10 : 12;
  const paddingClass =
    size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs";

  return (
    <span className={`${config.cls} ${paddingClass} ${className}`}>
      <Icon size={iconSize} strokeWidth={2.5} />
      {config.label}
    </span>
  );
}
