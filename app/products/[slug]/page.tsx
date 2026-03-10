"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Truck,
  Shield,
  RefreshCcw,
  Share2,
} from "lucide-react";
import { getProductBySlug, getRelatedProducts, reviews } from "@/lib/data";
import { useCartStore, useWishlistStore } from "@/lib/store";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { notFound } from "next/navigation";

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = getProductBySlug(slug);

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const { addItem } = useCartStore();
  const { isInWishlist, toggleItem } = useWishlistStore();

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.id);
  const productReviews = reviews.filter((r) => r.productSlug === slug);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, prev + delta));
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setSelectedImage(
      (prev) => (prev - 1 + product.images.length) % product.images.length
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/collections/all"
            className="hover:text-foreground transition-colors"
          >
            Products
          </Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>
      </div>

      {/* Product Section */}
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            {/* Main Image */}
            <div className="relative aspect-square rounded-xl overflow-hidden bg-card border border-border">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={product.images[selectedImage] || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              {/* Navigation Arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.tags.includes("best-seller") && (
                  <span className="px-3 py-1 bg-primary text-primary-foreground text-sm font-bold rounded">
                    BEST SELLER
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={cn(
                      "relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors",
                      selectedImage === index
                        ? "border-primary"
                        : "border-border hover:border-muted-foreground"
                    )}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${product.name} ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Collection Badge */}
            <Link
              href={`/collections/${product.collection.toLowerCase().replace(/ /g, "-")}`}
              className="text-sm text-primary hover:underline"
            >
              {product.collection}
            </Link>

            {/* Title */}
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
              {product.name}
            </h1>

            {/* Inspired By */}
            {product.inspiredBy && (
              <p className="text-muted-foreground">
                Inspired by{" "}
                <span className="text-foreground font-medium">
                  {product.inspiredBy}
                </span>
              </p>
            )}

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "w-5 h-5",
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground"
                    )}
                  />
                ))}
              </div>
              <span className="text-foreground font-medium">
                {product.rating}
              </span>
              <span className="text-muted-foreground">
                ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-foreground">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            {/* Scent Notes */}
            {product.scentNotes && (
              <div className="space-y-3">
                <h3 className="font-semibold text-foreground">Scent Profile</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">
                      Top Notes
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {product.scentNotes.top.map((note) => (
                        <span
                          key={note}
                          className="px-2 py-1 bg-muted text-xs rounded"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">
                      Middle Notes
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {product.scentNotes.middle.map((note) => (
                        <span
                          key={note}
                          className="px-2 py-1 bg-muted text-xs rounded"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">
                      Base Notes
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {product.scentNotes.base.map((note) => (
                        <span
                          key={note}
                          className="px-2 py-1 bg-muted text-xs rounded"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Quantity Selector */}
              <div className="flex items-center border border-border rounded-lg">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  className="p-3 hover:bg-muted transition-colors disabled:opacity-50"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="px-6 font-medium">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  className="p-3 hover:bg-muted transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              {/* Add to Cart */}
              <Button
                onClick={handleAddToCart}
                size="lg"
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
              >
                <ShoppingBag className="w-5 h-5" />
                Add to Cart
              </Button>

              {/* Wishlist */}
              <Button
                variant="outline"
                size="lg"
                onClick={() => toggleItem(product)}
                className={cn(inWishlist && "border-primary text-primary")}
              >
                <Heart
                  className={cn("w-5 h-5", inWishlist && "fill-current")}
                />
              </Button>

              {/* Share */}
              <Button variant="outline" size="lg">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">
                  Free Shipping $30+
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">
                  30-Day Guarantee
                </span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCcw className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">
                  Refillable
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs Section */}
        <div className="mt-16">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full justify-start border-b border-border bg-transparent h-auto p-0 gap-8">
              <TabsTrigger
                value="description"
                className="border-b-2 border-transparent data-[state=active]:border-primary rounded-none pb-4 px-0"
              >
                Description
              </TabsTrigger>
              <TabsTrigger
                value="reviews"
                className="border-b-2 border-transparent data-[state=active]:border-primary rounded-none pb-4 px-0"
              >
                Reviews ({productReviews.length || product.reviewCount})
              </TabsTrigger>
              <TabsTrigger
                value="shipping"
                className="border-b-2 border-transparent data-[state=active]:border-primary rounded-none pb-4 px-0"
              >
                Shipping & Returns
              </TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="pt-8">
              <div className="prose prose-invert max-w-3xl">
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
                <h3 className="text-foreground mt-6 mb-4">How to Use</h3>
                <ol className="text-muted-foreground space-y-2">
                  <li>Remove the cap from your Formula Scents bottle</li>
                  <li>Adjust the wick to control scent intensity</li>
                  <li>Place in your car&apos;s cup holder or vent</li>
                  <li>Enjoy your premium scent for 4-6 weeks</li>
                </ol>
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="pt-8">
              <div className="space-y-6">
                {(productReviews.length > 0
                  ? productReviews
                  : reviews.slice(0, 4)
                ).map((review) => (
                  <div
                    key={review.id}
                    className="p-6 bg-card rounded-lg border border-border"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="font-medium text-foreground">
                          {review.author}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(review.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              "w-4 h-4",
                              i < review.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-muted-foreground"
                            )}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground">{review.content}</p>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="shipping" className="pt-8">
              <div className="prose prose-invert max-w-3xl">
                <h3 className="text-foreground mb-4">Shipping</h3>
                <ul className="text-muted-foreground space-y-2">
                  <li>Free shipping on orders over $30</li>
                  <li>Standard shipping: 3-5 business days</li>
                  <li>Express shipping: 1-2 business days</li>
                  <li>International shipping available</li>
                </ul>
                <h3 className="text-foreground mt-6 mb-4">Returns</h3>
                <ul className="text-muted-foreground space-y-2">
                  <li>30-day satisfaction guarantee</li>
                  <li>Free returns on unopened products</li>
                  <li>Contact support for assistance</li>
                </ul>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-foreground mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
