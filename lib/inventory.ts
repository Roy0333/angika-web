/**
 * Stock status rules (SOP §6.2). Pure functions so they can be used on the server and in UI.
 *
 * | Quantity                          | Status       |
 * | --------------------------------- | ------------ |
 * | greater than threshold            | In Stock     |
 * | > 0 and at or below threshold     | Low Stock    |
 * | equals zero                       | Out of Stock |
 */
export type StockStatus = "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK";

export const stockStatusLabel: Record<StockStatus, string> = {
  IN_STOCK: "In Stock",
  LOW_STOCK: "Low Stock",
  OUT_OF_STOCK: "Out of Stock",
};

export function getStockStatus(stockQuantity: number, lowStockThreshold: number): StockStatus {
  if (stockQuantity <= 0) return "OUT_OF_STOCK";
  if (stockQuantity <= lowStockThreshold) return "LOW_STOCK";
  return "IN_STOCK";
}

/**
 * True when a product can be ordered now: marked available and not out of stock (SOP §6.2, §8.6). Products that
 * fail this are shown as unavailable, can't go in the cart and are left out of the WhatsApp cart message.
 */
export function isOrderable(product: { availability: string; stockStatus: StockStatus }) {
  return product.availability === "AVAILABLE" && product.stockStatus !== "OUT_OF_STOCK";
}
