"use client";

import { CartItem } from "@/features/cart/cartSlice";
import useCart from "@/hooks/useCart";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";

interface CartItemComponentProps {
  item: CartItem;
}

const CartItemComponent = ({ item }: CartItemComponentProps) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity } = item;

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1) {
      updateQuantity(product.id, newQuantity);
    }
  };

  const itemTotal = product.price * quantity;

  return (
    <div className="flex gap-4 rounded-lg border border-border bg-card p-4">
      {/* Product Image */}
      <div className="relative h-24 w-24 flex-shrink-0 rounded-lg bg-muted overflow-hidden">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.title}
          fill
          className="object-contain p-2"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 space-y-2">
        <h3 className="font-semibold text-foreground line-clamp-2">
          {product.title}
        </h3>
        <p className="text-sm text-muted-foreground">
          ${product.price.toFixed(2)} each
        </p>

        {/* Quantity Controls */}
        <div className="flex items-center gap-2 w-fit border border-border rounded-lg bg-muted">
          <button
            onClick={() => handleQuantityChange(quantity - 1)}
            className="p-1 hover:bg-border transition-colors"
            aria-label="Decrease quantity"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-6 text-center text-sm font-semibold">
            {quantity}
          </span>
          <button
            onClick={() => handleQuantityChange(quantity + 1)}
            className="p-1 hover:bg-border transition-colors"
            aria-label="Increase quantity"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Price and Remove */}
      <div className="flex flex-col items-end justify-between">
        <div className="text-right">
          <p className="text-lg font-bold text-primary">
            ${itemTotal.toFixed(2)}
          </p>
          <p className="text-xs text-muted-foreground">Total</p>
        </div>

        <button
          onClick={() => removeFromCart(product.id)}
          className="p-2 rounded-lg hover:bg-destructive/10 transition-colors text-destructive"
          aria-label="Remove from cart"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default CartItemComponent;
