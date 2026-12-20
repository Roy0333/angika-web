import { cn } from "@/lib/utils";
import { stockStatusLabel, type StockStatus } from "@/lib/inventory";

const styles: Record<StockStatus, string> = {
  IN_STOCK: "bg-stock-in/15 text-stock-in",
  LOW_STOCK: "bg-stock-low/20 text-foreground",
  OUT_OF_STOCK: "bg-stock-out/15 text-stock-out",
};

/** Coloured label for In Stock / Low Stock / Out of Stock. */
export function StockBadge({ status, className }: { status: StockStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        styles[status],
        className,
      )}
    >
      {stockStatusLabel[status]}
    </span>
  );
}
