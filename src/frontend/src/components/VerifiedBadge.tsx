import { ShieldCheck } from "lucide-react";

interface VerifiedBadgeProps {
  size?: "sm" | "md";
  showLabel?: boolean;
  className?: string;
}

export function VerifiedBadge({
  size = "md",
  showLabel = true,
  className = "",
}: VerifiedBadgeProps) {
  const iconSize = size === "sm" ? 10 : 12;
  const paddingClass =
    size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-3 py-1 text-xs";

  return (
    <span
      className={`badge-verified ${paddingClass} ${className}`}
      title="Verified Student"
    >
      <ShieldCheck size={iconSize} strokeWidth={2.5} />
      {showLabel && "Verified Student"}
    </span>
  );
}
