import { FormDataType } from "@/app/checkout/page";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

interface OrderCompleteProps {
  orderId: string;
  formData: FormDataType;
}

const OrderComplete = ({ orderId, formData }: OrderCompleteProps) => {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center py-12 rounded-lg border border-border bg-card p-8 text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Order Confirmed!
          </h1>
          <p className="text-muted-foreground mb-4">
            Thank you for your purchase
          </p>
          <p className="text-lg font-semibold text-primary mb-6">
            Order ID: {orderId}
          </p>

          <p className="text-sm text-muted-foreground mb-6">
            A confirmation email has been sent to {formData.email}
          </p>

          <Link
            href="/"
            className="rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
};

export default OrderComplete;
