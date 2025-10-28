"use client";

import type React from "react";

import type { Product } from "@/lib/store";
import { useCart } from "@/lib/store";
import { ShoppingCart, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <Link href={`/product/${product.id}`}>
      <div className="group h-full rounded-lg border border-border bg-card p-4 transition-all hover:shadow-lg hover:border-primary">
        <div className="relative mb-4 h-48 w-full overflow-hidden rounded-lg bg-muted">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={"product.title"}
            fill
            className="object-contain p-4 group-hover:scale-105 transition-transform"
          />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase">
            {product.category}
          </p>
          <h3 className="line-clamp-2 text-sm font-semibold text-foreground">
            {product.title}
          </h3>

          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium text-foreground">
              {product.rating.rate}
            </span>
            <span className="text-xs text-muted-foreground">
              ({product.rating.count})
            </span>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-lg font-bold text-primary">
              ${product.price.toFixed(2)}
            </span>
            <button
              onClick={handleAddToCart}
              className={`rounded-lg p-2 transition-all ${
                isAdded
                  ? "bg-green-500 text-white"
                  : "bg-primary text-primary-foreground hover:opacity-90"
              }`}
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
