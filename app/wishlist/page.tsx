"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, ArrowRight, Trash2 } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Mock wishlist items for demo
const mockWishlistItems = [
  {
    id: "1",
    name: "Dior Sauvage Clone",
    slug: "dior-sauvage-clone",
    price: 19.99,
    image: "/placeholder.jpg?height=300&width=300",
    description: "Fresh, spicy, and sophisticated fragrance",
    inStock: true,
  },
  {
    id: "2",
    name: "Creed Aventus Clone",
    slug: "creed-aventus-clone",
    price: 22.99,
    image: "/placeholder.jpg?height=300&width=300",
    description: "Premium fruity and woody notes",
    inStock: true,
  },
  {
    id: "3",
    name: "Bleu de Chanel Clone",
    slug: "bleu-de-chanel-clone",
    price: 18.99,
    image: "/placeholder.jpg?height=300&width=300",
    description: "Elegant and timeless fragrance",
    inStock: false,
  },
];

export default function WishlistPage() {
  const { addItem } = useCartStore();

  const handleAddToCart = (item: typeof mockWishlistItems[0]) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: 1,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 lg:px-8 py-8 lg:py-12">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Heart className="w-8 h-8 text-primary fill-primary" />
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
            Your Wishlist
          </h1>
        </div>

        {mockWishlistItems.length > 0 ? (
          <>
            {/* Info Box */}
            <div className="bg-muted/50 border border-border rounded-lg p-4 mb-8">
              <p className="text-sm text-foreground">
                Save items to your wishlist to purchase them later. You have{" "}
                <span className="font-semibold">{mockWishlistItems.length}</span> items saved.
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockWishlistItems.map((item) => (
                <div
                  key={item.id}
                  className="group bg-card border border-border rounded-lg overflow-hidden transition-all hover:shadow-md"
                >
                  {/* Image */}
                  <div className="relative w-full aspect-square bg-muted overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <button className="absolute top-3 right-3 p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-destructive hover:text-destructive-foreground transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                    {!item.inStock && (
                      <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
                        <span className="text-background font-semibold">Out of Stock</span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="font-semibold text-foreground mb-1 line-clamp-2">
                      {item.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-1">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-bold text-foreground">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="space-y-2">
                      <Button
                        onClick={() => handleAddToCart(item)}
                        disabled={!item.inStock}
                        className="w-full"
                        size="sm"
                      >
                        <ShoppingBag className="w-4 h-4 mr-2" />
                        Add to Cart
                      </Button>
                      <Link href={`/products/${item.slug}`}>
                        <Button
                          variant="outline"
                          className="w-full"
                          size="sm"
                        >
                          View Details
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping */}
            <div className="mt-12 text-center">
              <Link href="/collections/all">
                <Button size="lg">
                  Continue Shopping
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center min-h-[400px]">
            <Heart className="w-16 h-16 text-muted mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-muted-foreground mb-6 text-center max-w-sm">
              Start adding your favorite products to your wishlist and they'll appear here.
            </p>
            <Link href="/collections/all">
              <Button size="lg">
                Explore Products
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
