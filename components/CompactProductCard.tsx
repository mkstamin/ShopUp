"use client";

import { Product } from "@/features/cart/cartSlice";
import useCart from "@/hooks/useCart";
import { ShoppingCart, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface CompactProductCardProps {
  product: Product;
}

const CompactProductCard = ({ product }: CompactProductCardProps) => {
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
      <div className="group h-full rounded-lg border border-border bg-card p-3 transition-all hover:shadow-md hover:border-primary">
        <div className="relative mb-3 h-32 w-full overflow-hidden rounded-lg bg-muted">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.title}
            fill
            className="object-contain p-2 group-hover:scale-105 transition-transform"
          />
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-medium text-muted-foreground uppercase line-clamp-1">
            {product.category}
          </p>
          <h3 className="line-clamp-2 text-xs font-semibold text-foreground">
            {product.title}
          </h3>

          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium text-foreground">
              {product.rating.rate}
            </span>
            <span className="text-xs text-muted-foreground">
              ({product.rating.count})
            </span>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-base font-bold text-primary">
              ${product.price.toFixed(2)}
            </span>
            <button
              onClick={handleAddToCart}
              className={`rounded-lg p-1.5 transition-all ${
                isAdded
                  ? "bg-green-500 text-white"
                  : "bg-primary text-primary-foreground hover:opacity-90"
              }`}
            >
              <ShoppingCart className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CompactProductCard;
