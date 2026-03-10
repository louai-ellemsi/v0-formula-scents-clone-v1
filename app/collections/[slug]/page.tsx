"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Filter, SlidersHorizontal, Grid3X3, LayoutGrid, ChevronDown } from "lucide-react";
import { products, collections, bundles, getBestSellers } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { BundleCard } from "@/components/bundle-card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

const priceRanges = [
  { label: "Under $15", min: 0, max: 15 },
  { label: "$15 - $18", min: 15, max: 18 },
  { label: "$18 - $20", min: 18, max: 20 },
  { label: "Over $20", min: 20, max: Infinity },
];

const categories = [
  { id: "inspired", label: "Inspired Collection" },
  { id: "luxury", label: "Luxury Collection" },
  { id: "nitroscent", label: "Nitroscent Collection" },
  { id: "synthetic", label: "Synthetic+ Series" },
];

type SortOption = "featured" | "price-low" | "price-high" | "rating" | "newest";

export default function CollectionPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<number[]>([]);
  const [gridSize, setGridSize] = useState<"small" | "large">("large");

  // Get collection info
  const collection = collections.find((c) => c.slug === slug);
  const isBundles = slug === "bundles" || slug === "formula-bundles";
  const isBestSellers = slug === "best-sellers";
  const isAll = slug === "all";

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Filter by collection
    if (!isAll && !isBestSellers && !isBundles) {
      const collectionName = collection?.name || "";
      filtered = filtered.filter(
        (p) => p.collection.toLowerCase() === collectionName.toLowerCase()
      );
    }

    // Filter by best sellers
    if (isBestSellers) {
      filtered = getBestSellers();
    }

    // Filter by selected categories
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p) => selectedCategories.includes(p.category));
    }

    // Filter by price ranges
    if (selectedPriceRanges.length > 0) {
      filtered = filtered.filter((p) =>
        selectedPriceRanges.some((rangeIndex) => {
          const range = priceRanges[rangeIndex];
          return p.price >= range.min && p.price < range.max;
        })
      );
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        filtered.reverse();
        break;
      default:
        // Keep original order for featured
        break;
    }

    return filtered;
  }, [slug, sortBy, selectedCategories, selectedPriceRanges, collection, isAll, isBestSellers, isBundles]);

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((c) => c !== categoryId)
        : [...prev, categoryId]
    );
  };

  const togglePriceRange = (index: number) => {
    setSelectedPriceRanges((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedPriceRanges([]);
  };

  const pageTitle = isBundles
    ? "Formula Bundles"
    : isBestSellers
    ? "Best Sellers"
    : isAll
    ? "All Products"
    : collection?.name || "Collection";

  const pageDescription = isBundles
    ? "Save big with our curated bundle collections"
    : isBestSellers
    ? "Our most popular scents loved by car enthusiasts"
    : isAll
    ? "Browse our complete collection of premium car air fresheners"
    : collection?.description || "";

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h1 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
              {pageTitle}
            </h1>
            <p className="text-muted-foreground">{pageDescription}</p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            {/* Mobile Filter Button */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="lg:hidden gap-2 bg-transparent">
                  <Filter className="w-4 h-4" />
                  Filters
                  {(selectedCategories.length > 0 || selectedPriceRanges.length > 0) && (
                    <span className="ml-1 px-1.5 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">
                      {selectedCategories.length + selectedPriceRanges.length}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-6">
                  <FilterContent
                    selectedCategories={selectedCategories}
                    selectedPriceRanges={selectedPriceRanges}
                    toggleCategory={toggleCategory}
                    togglePriceRange={togglePriceRange}
                    clearFilters={clearFilters}
                  />
                </div>
              </SheetContent>
            </Sheet>

            {/* Product Count */}
            <p className="text-sm text-muted-foreground hidden sm:block">
              {isBundles
                ? `${bundles.length} bundles`
                : `${filteredProducts.length} products`}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Sort */}
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
              <SelectTrigger className="w-40 lg:w-48">
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
              </SelectContent>
            </Select>

            {/* Grid Toggle */}
            <div className="hidden md:flex items-center border border-border rounded-lg">
              <button
                onClick={() => setGridSize("large")}
                className={cn(
                  "p-2 transition-colors",
                  gridSize === "large" ? "bg-muted" : "hover:bg-muted/50"
                )}
                aria-label="Large grid"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setGridSize("small")}
                className={cn(
                  "p-2 transition-colors",
                  gridSize === "small" ? "bg-muted" : "hover:bg-muted/50"
                )}
                aria-label="Small grid"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar Filters */}
          {!isBundles && (
            <div className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24">
                <FilterContent
                  selectedCategories={selectedCategories}
                  selectedPriceRanges={selectedPriceRanges}
                  toggleCategory={toggleCategory}
                  togglePriceRange={togglePriceRange}
                  clearFilters={clearFilters}
                />
              </div>
            </div>
          )}

          {/* Product Grid */}
          <div className="flex-1">
            {isBundles ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {bundles.map((bundle, index) => (
                  <motion.div
                    key={bundle.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <BundleCard bundle={bundle} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div
                className={cn(
                  "grid gap-4 lg:gap-6",
                  gridSize === "large"
                    ? "grid-cols-2 lg:grid-cols-3"
                    : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
                )}
              >
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <ProductCard
                      product={product}
                      variant={gridSize === "small" ? "compact" : "default"}
                    />
                  </motion.div>
                ))}
              </div>
            )}

            {/* Empty State */}
            {filteredProducts.length === 0 && !isBundles && (
              <div className="text-center py-16">
                <p className="text-muted-foreground mb-4">
                  No products found matching your filters.
                </p>
                <Button onClick={clearFilters} variant="outline">
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterContent({
  selectedCategories,
  selectedPriceRanges,
  toggleCategory,
  togglePriceRange,
  clearFilters,
}: {
  selectedCategories: string[];
  selectedPriceRanges: number[];
  toggleCategory: (id: string) => void;
  togglePriceRange: (index: number) => void;
  clearFilters: () => void;
}) {
  return (
    <div className="space-y-6">
      {/* Clear Filters */}
      {(selectedCategories.length > 0 || selectedPriceRanges.length > 0) && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="text-primary"
        >
          Clear all filters
        </Button>
      )}

      {/* Categories */}
      <div>
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          Category
          <ChevronDown className="w-4 h-4" />
        </h3>
        <div className="space-y-3">
          {categories.map((category) => (
            <label
              key={category.id}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <Checkbox
                checked={selectedCategories.includes(category.id)}
                onCheckedChange={() => toggleCategory(category.id)}
              />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {category.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          Price
          <ChevronDown className="w-4 h-4" />
        </h3>
        <div className="space-y-3">
          {priceRanges.map((range, index) => (
            <label
              key={range.label}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <Checkbox
                checked={selectedPriceRanges.includes(index)}
                onCheckedChange={() => togglePriceRange(index)}
              />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {range.label}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
