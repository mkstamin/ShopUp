"use client";

import ProductImageGallery from "@/components/ProductImageGallery";
import RelatedProducts from "@/components/RelatedProducts";
import { Product } from "@/features/cart/cartSlice";
import useCart from "@/hooks/useCart";

import { ArrowLeft, Minus, Plus, ShoppingCart, Star } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdded, setIsAdded] = useState(false);

  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(
          `https://fakestoreapi.com/products/${productId}`
        );
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const handleAddToCart = () => {
    if (!product) return;

    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleQuantityChange = (value: number) => {
    if (value >= 1) {
      setQuantity(value);
    }
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
          </div>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <button
            onClick={() => router.back()}
            className="mb-6 flex items-center gap-2 text-primary hover:opacity-80 transition-opacity"
          >
            <ArrowLeft className="h-5 w-5" />
            Back
          </button>
          <div className="text-center py-12">
            <p className="text-lg font-medium text-muted-foreground">
              Product not found
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-2 py-4 xs:px-3 sm:px-6 sm:py-8 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="mb-3 xs:mb-4 sm:mb-6 flex items-center gap-2 text-primary hover:opacity-80 transition-opacity text-sm xs:text-base"
        >
          <ArrowLeft className="h-4 w-4 xs:h-5 xs:w-5" />
          Back
        </button>

        {/* Product Details */}
        <div className="grid gap-4 xs:gap-5 sm:gap-8 md:grid-cols-2">
          <ProductImageGallery
            productImage={product.image}
            productTitle={product.title}
          />

          {/* Product Info */}
          <div className="space-y-3 xs:space-y-4 sm:space-y-6">
            {/* Category */}
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase">
                {product.category}
              </p>
            </div>

            {/* Title */}
            <div>
              <h1 className="text-xl xs:text-2xl sm:text-3xl font-bold text-foreground">
                {product.title}
              </h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 xs:gap-4">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 xs:h-5 xs:w-5 fill-yellow-400 text-yellow-400" />
                <span className="text-base xs:text-lg font-semibold text-foreground">
                  {product.rating.rate}
                </span>
              </div>
              <span className="text-xs xs:text-sm text-muted-foreground">
                ({product.rating.count} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="border-t border-b border-border py-3 xs:py-4">
              <p className="text-2xl xs:text-3xl sm:text-4xl font-bold text-primary">
                ${product.price.toFixed(2)}
              </p>
            </div>

            {/* Description */}
            <div>
              <h2 className="mb-2 text-xs xs:text-sm font-semibold text-foreground">
                Description
              </h2>
              <p className="text-xs xs:text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </p>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-2 xs:space-y-3 sm:space-y-4">
              <div className="flex flex-col xs:flex-row xs:items-center gap-2 xs:gap-3 sm:gap-4">
                <span className="text-xs xs:text-sm font-medium text-foreground">
                  Quantity:
                </span>
                <div className="flex items-center gap-1 xs:gap-2 border border-border rounded-lg bg-card w-fit">
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    className="p-1 xs:p-2 hover:bg-muted transition-colors"
                  >
                    <Minus className="h-3 w-3 xs:h-4 xs:w-4" />
                  </button>
                  <span className="w-6 xs:w-8 text-center text-sm xs:text-base font-semibold">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    className="p-1 xs:p-2 hover:bg-muted transition-colors"
                  >
                    <Plus className="h-3 w-3 xs:h-4 xs:w-4" />
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className={`w-full rounded-lg py-2 xs:py-3 text-sm xs:text-base font-semibold transition-all flex items-center justify-center gap-2 ${
                  isAdded
                    ? "bg-green-500 text-white"
                    : "bg-primary text-primary-foreground hover:opacity-90"
                }`}
              >
                <ShoppingCart className="h-4 w-4 xs:h-5 xs:w-5" />
                {isAdded ? "Added to Cart!" : "Add to Cart"}
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {product && (
          <div className="mt-8 xs:mt-10 sm:mt-16 border-t border-border pt-6 xs:pt-8 sm:pt-12">
            <RelatedProducts
              currentProductId={product.id}
              category={product.category}
            />
          </div>
        )}
      </div>
    </main>
  );
}
