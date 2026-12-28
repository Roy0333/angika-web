"use client";

import { useEffect, useState } from "react";
import { apiGet, endpoints } from "@/lib/api-client";
import type { ProductCardData } from "@/types/product";

type LookupState = {
  key: string;
  products: Map<number, ProductCardData>;
  error: string | null;
};

/**
 * Current product data for IDs kept in the browser (cart, guest wishlist), from /api/products/lookup.
 * Pass null while browser storage hasn't been read yet. An ID missing from `products` once `loading` is false is
 * no longer available (hidden, archived or deleted).
 */
export function useProductLookup(ids: number[] | null) {
  const key = ids ? [...new Set(ids)].sort((a, b) => a - b).join(",") : "";
  const [state, setState] = useState<LookupState>({ key: "", products: new Map(), error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!key) return;
    const controller = new AbortController();
    apiGet<{ data: ProductCardData[] }>(endpoints.productLookup(key.split(",").map(Number)), {
      signal: controller.signal,
    })
      .then(({ data }) => setState({ key, products: new Map(data.map((p) => [p.id, p])), error: null }))
      .catch(() => {
        if (!controller.signal.aborted) {
          setState({ key, products: new Map(), error: "We couldn't load these pieces. Please try again." });
        }
      });
    return () => controller.abort();
  }, [key, attempt]);

  // Removing an item changes the key but needs no new data, so only wait when an ID hasn't been loaded yet.
  const fresh = key === "" || state.key === key;
  const waiting = ids === null || (!fresh && ids.some((id) => !state.products.has(id)));
  return {
    products: key === "" ? new Map<number, ProductCardData>() : state.products,
    loading: waiting,
    error: fresh ? state.error : null,
    retry: () => {
      setState((s) => ({ ...s, key: "" }));
      setAttempt((n) => n + 1);
    },
  };
}
