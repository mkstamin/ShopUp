"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

interface ProductImageGalleryProps {
  productImage: string;
  productTitle: string;
}

const ProductImageGallery = ({
  productImage,
  productTitle,
}: ProductImageGalleryProps) => {
  const galleryImages = [
    productImage,
    productImage,
    productImage,
    productImage,
    productImage,
  ];

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const thumbnailContainerRef = useRef<HTMLDivElement>(null);

  const handlePrevious = () => {
    setSelectedImageIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setSelectedImageIndex((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const diff = e.clientX - dragStart;
    setDragOffset(diff);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setIsDragging(false);

    const diff = e.clientX - dragStart;
    const threshold = 50;

    if (diff > threshold) {
      handlePrevious();
    } else if (diff < -threshold) {
      handleNext();
    }

    setDragOffset(0);
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false);
      setDragOffset(0);
    }
  };

  return (
    <>
      {/* Main Image Display */}
      <div className="space-y-3 sm:space-y-4">
        <div
          onClick={() => setIsLightboxOpen(true)}
          className="flex items-center justify-center rounded-lg border border-border bg-card p-4 sm:p-8 cursor-pointer hover:border-primary transition-colors group"
        >
          <div className="relative h-64 sm:h-80 md:h-96 w-full">
            <Image
              src={galleryImages[selectedImageIndex] || "/placeholder.svg"}
              alt={productTitle}
              fill
              className="object-contain group-hover:scale-105 transition-transform duration-300"
              priority
            />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Left Arrow */}
          <button
            onClick={handlePrevious}
            className="flex-shrink-0 p-1.5 sm:p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          {/* Carousel Container */}
          <div
            ref={thumbnailContainerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            className="flex-1 overflow-hidden rounded-lg"
          >
            <div
              className={`flex gap-2 sm:gap-3 ${
                isDragging ? "" : "transition-transform duration-300"
              }`}
              style={{
                transform: `translateX(calc(-${
                  selectedImageIndex * (80 + 12)
                }px + ${dragOffset}px))`,
                cursor: isDragging ? "grabbing" : "grab",
              }}
            >
              {galleryImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative h-16 w-16 sm:h-20 sm:w-20 flex-shrink-0 rounded-lg border-2 transition-all ${
                    selectedImageIndex === index
                      ? "border-primary"
                      : "border-border hover:border-muted-foreground"
                  }`}
                  draggable={false}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${productTitle} view ${index + 1}`}
                    fill
                    className="rounded-md object-cover pointer-events-none"
                    draggable={false}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="flex-shrink-0 p-1.5 sm:p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="relative max-h-screen max-w-4xl w-full">
            {/* Close Button */}
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors"
              aria-label="Close lightbox"
            >
              <X className="h-8 w-8" />
            </button>

            {/* Main Image in Lightbox */}
            <div className="relative h-64 sm:h-96 md:h-[600px] w-full">
              <Image
                src={galleryImages[selectedImageIndex] || "/placeholder.svg"}
                alt={productTitle}
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={handlePrevious}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 text-white hover:text-gray-300 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 text-white hover:text-gray-300 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="h-8 w-8" />
            </button>

            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm font-medium bg-black/50 px-3 py-1 rounded-full">
              {selectedImageIndex + 1} / {galleryImages.length}
            </div>

            {/* Thumbnail Navigation in Lightbox */}
            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2">
              {galleryImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative h-12 w-12 rounded-md border-2 transition-all ${
                    selectedImageIndex === index
                      ? "border-white"
                      : "border-gray-600 hover:border-gray-400"
                  }`}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${productTitle} view ${index + 1}`}
                    fill
                    className="rounded-md object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductImageGallery;
