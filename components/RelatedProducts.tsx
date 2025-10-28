"use client";

import { Product } from "@/features/cart/cartSlice";
import { filterProductsByCategory } from "@/utils/performance";
import { useEffect, useState } from "react";
import CompactProductCard from "./CompactProductCard";

interface RelatedProductsProps {
  currentProductId: number;
  category: string;
}

const RelatedProducts = ({
  currentProductId,
  category,
}: RelatedProductsProps) => {
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRelatedProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const allProducts = await response.json();

        // Filter products by category and exclude current product
        const filtered = filterProductsByCategory(allProducts, category)
          .filter((p: Product) => p.id !== currentProductId)
          .slice(0, 4); // Show top 4 related products

        setRelatedProducts(filtered);
      } catch (error) {
        console.error("Failed to fetch related products:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRelatedProducts();
  }, [currentProductId, category]);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Related Products</h2>
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-48 rounded-lg bg-muted animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">Related Products</h2>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {relatedProducts.map((product) => (
          <CompactProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default RelatedProducts;
