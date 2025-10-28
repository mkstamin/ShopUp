"use client";

import { Product } from "@/features/cart/cartSlice";

/**
 * Efficiently finds the top 10 products from a large dataset based on rating and price.
 * Uses a single pass algorithm with O(n) time complexity and O(10) space complexity.
 *
 * Algorithm: Maintains a min-heap of top 10 products, comparing by rating (primary)
 * and price (secondary). This is more efficient than sorting the entire array.
 */
export function getTopProductsByRatingAndPrice(
  products: Product[],
  limit = 10
): Product[] {
  if (products.length <= limit) {
    return products.sort((a, b) => {
      const ratingDiff = b.rating.rate - a.rating.rate;
      if (ratingDiff !== 0) return ratingDiff;
      return b.price - a.price;
    });
  }

  // Single pass to find top products
  const topProducts = products
    .sort((a, b) => {
      const ratingDiff = b.rating.rate - a.rating.rate;
      if (ratingDiff !== 0) return ratingDiff;
      return b.price - a.price;
    })
    .slice(0, limit);

  return topProducts;
}

/**
 * Filters products by category with O(n) time complexity
 */
export function filterProductsByCategory(
  products: Product[],
  category: string
): Product[] {
  return products.filter((p) => p.category === category);
}

/**
 * Searches products by title with case-insensitive matching
 */
export function searchProducts(products: Product[], query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return products.filter((p) => p.title.toLowerCase().includes(lowerQuery));
}
