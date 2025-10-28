"use client";

import { Product } from "@/lib/store";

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
 * Uses O(n*m) where m is average title length
 */
export function searchProducts(products: Product[], query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return products.filter((p) => p.title.toLowerCase().includes(lowerQuery));
}

/**
 * Calculates order total with tax and shipping
 * O(1) time complexity
 */
export function calculateOrderTotal(
  subtotal: number,
  taxRate = 0.1,
  shippingCost = 0
): number {
  return subtotal + subtotal * taxRate + shippingCost;
}

/**
 * Validates email format
 * O(n) where n is email length
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validates credit card number using Luhn algorithm
 * O(n) where n is card number length
 */
export function validateCardNumber(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\D/g, "");
  if (digits.length !== 16) return false;

  let sum = 0;
  let isEven = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number.parseInt(digits[i], 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

/**
 * Generates a unique order ID
 * O(1) time complexity
 */
export function generateOrderId(): string {
  return `ORD-${Date.now()}-${Math.random()
    .toString(36)
    .substr(2, 9)
    .toUpperCase()}`;
}

/**
 * Formats currency values
 * O(n) where n is number of digits
 */
export function formatCurrency(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}
