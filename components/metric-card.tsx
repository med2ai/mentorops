import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function MetricCard({
  title,
  value,
  change,
  icon: Icon,
  tone = "teal"
}: {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
  tone?: "teal" | "green" | "amber" | "red" | "blue";
}) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="mt-2 font-heading text-2xl font-semibold">{value}</p>
          <p className="mt-1 text-xs text-muted-foreground">{change}</p>
        </div>
        <div
          className={cn(
            "grid h-10 w-10 place-items-center rounded-md",
            tone === "teal" && "bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300",
            tone === "green" && "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
            tone === "amber" && "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
            tone === "red" && "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300",
            tone === "blue" && "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
          )}
        >
          <Icon size={18} />
        </div>
      </div>
    </Card>
  );
}
