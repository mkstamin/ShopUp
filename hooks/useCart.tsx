"use client";

import {
  addToCart,
  clearCart,
  Product,
  removeFromCart,
  updateQuantity,
} from "@/features/cart/cartSlice";
import { RootState } from "@/store/store";
import { useDispatch, useSelector } from "react-redux";

const useCart = () => {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);

  return {
    items,
    addToCart: (product: Product) => dispatch(addToCart(product)),
    removeFromCart: (productId: number) => dispatch(removeFromCart(productId)),
    updateQuantity: (productId: number, quantity: number) =>
      dispatch(updateQuantity({ productId, quantity })),
    clearCart: () => dispatch(clearCart()),
    getTotalPrice: () =>
      items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
      ),
    getTotalItems: () =>
      items.reduce((total, item) => total + item.quantity, 0),
  };
};

export default useCart;
