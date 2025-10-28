import { CartItem } from "@/features/cart/cartSlice";

interface OrderSummeryProps {
  items: CartItem[];
  totalPrice: number;
  finalTotal: number;
  tax: number;
}

const OrderSummery = ({
  items,
  totalPrice,
  finalTotal,
  tax,
}: OrderSummeryProps) => {
  return (
    <div className="rounded-lg border border-border bg-card p-6 h-fit sticky top-20">
      <h2 className="mb-6 text-lg font-semibold text-foreground">
        Order Summary
      </h2>

      <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
        {items.map((item) => (
          <div key={item.product.id} className="flex justify-between text-sm">
            <span className="text-muted-foreground line-clamp-1">
              {item.product.title}
            </span>
            <span className="text-foreground font-medium">
              ${(item.product.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      <div className="space-y-3 border-t border-border pt-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="text-foreground font-medium">
            ${totalPrice.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Tax (10%)</span>
          <span className="text-foreground font-medium">${tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Shipping</span>
          <span className="text-foreground font-medium">Free</span>
        </div>
        <div className="border-t border-border pt-3 flex justify-between">
          <span className="font-semibold text-foreground">Total</span>
          <span className="text-xl font-bold text-primary">
            ${finalTotal.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummery;
