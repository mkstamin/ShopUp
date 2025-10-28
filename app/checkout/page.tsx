"use client";

import type React from "react";

import OrderComplete from "@/components/OrderComplete";
import OrderSummery from "@/components/OrderSummery";
import PaymentInformation from "@/components/PaymentInformation";
import ShippingInformation from "@/components/ShippingInformation";
import { useCart } from "@/lib/store";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export interface FormDataType {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}

export default function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState("");

  const [formData, setFormData] = useState<FormDataType>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });

  const totalPrice = getTotalPrice();
  const tax = totalPrice * 0.1;
  const finalTotal = totalPrice + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    return (
      formData.firstName &&
      formData.lastName &&
      formData.email &&
      formData.phone &&
      formData.address &&
      formData.city &&
      formData.state &&
      formData.zipCode &&
      formData.cardNumber &&
      formData.expiryDate &&
      formData.cvv
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      alert("Please fill in all fields");
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Generate order ID
    const newOrderId = `ORD-${Date.now()}`;
    setOrderId(newOrderId);
    setOrderComplete(true);
    clearCart();

    setIsProcessing(false);
  };

  if (items.length === 0 && !orderComplete) {
    return (
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-primary hover:opacity-80 transition-opacity"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to Cart
          </Link>
          <div className="flex flex-col items-center justify-center py-12 rounded-lg border border-border bg-card">
            <p className="text-lg font-medium text-muted-foreground">
              Your cart is empty
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (orderComplete) {
    return <OrderComplete formData={formData} orderId={orderId} />;
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/cart"
          className="mb-6 inline-flex items-center gap-2 text-primary hover:opacity-80 transition-opacity"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Cart
        </Link>

        <h1 className="mb-8 text-3xl font-bold text-foreground">Checkout</h1>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Checkout Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
            {/* Shipping Information */}
            <ShippingInformation
              formData={formData}
              handleInputChange={handleInputChange}
            />

            {/* Payment Information */}
            <PaymentInformation
              formData={formData}
              handleInputChange={handleInputChange}
            />

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? "Processing..." : "Complete Purchase"}
            </button>
          </form>

          {/* Order Summary */}
          <OrderSummery
            finalTotal={finalTotal}
            items={items}
            tax={tax}
            totalPrice={totalPrice}
          />
        </div>
      </div>
    </main>
  );
}
