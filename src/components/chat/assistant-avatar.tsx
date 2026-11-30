import { PivotMark } from "@/components/brand/pivot-mark";
import { cn } from "@/lib/utils";

/** Navy rounded tile with the four-colour Pivot ring. */
export function AssistantAvatar({
  size = "md",
  className,
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const box = {
    sm: "h-8 w-8 rounded-lg",
    md: "h-9 w-9 rounded-[0.65rem]",
    lg: "h-14 w-14 rounded-2xl",
  }[size];
  const mark = { sm: "h-4.5 w-4.5", md: "h-5 w-5", lg: "h-8 w-8" }[size];
  return (
    <span className={cn("grid shrink-0 place-items-center bg-ink", box, className)}>
      <PivotMark className={mark} />
    </span>
  );
}
