import { cacheLife } from "next/cache";
import { priceCacheLife } from "./mode";

/** Sets a 'use cache' entry's life for price-derived data: see priceCacheLife in ./mode.ts. */
export function cachePriceLife(): void {
  if (priceCacheLife() === "days") cacheLife("days");
  else cacheLife("hours");
}
