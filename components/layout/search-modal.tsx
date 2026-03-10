"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight } from "lucide-react";
import { useSearchStore } from "@/lib/store";
import { searchProducts } from "@/lib/data";
import type { Product } from "@/lib/types";
import { Input } from "@/components/ui/input";

export function SearchModal() {
  const { isOpen, query, closeSearch, setQuery } = useSearchStore();
  const [results, setResults] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = useCallback((searchQuery: string) => {
    setQuery(searchQuery);
    if (searchQuery.length > 1) {
      setIsSearching(true);
      // Simulate a small delay for UX
      setTimeout(() => {
        setResults(searchProducts(searchQuery));
        setIsSearching(false);
      }, 200);
    } else {
      setResults([]);
    }
  }, [setQuery]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setResults([]);
      setQuery("");
    }
  }, [isOpen, setQuery]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearch}
            className="fixed inset-0 bg-background/90 backdrop-blur-md z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 mx-auto max-w-2xl bg-card border border-border rounded-xl shadow-2xl z-50 overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 p-4 border-b border-border">
              <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              <Input
                type="text"
                placeholder="Search for scents, collections..."
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                className="flex-1 border-0 bg-transparent text-lg focus-visible:ring-0 px-0"
                autoFocus
              />
              <div className="flex items-center gap-2">
                <kbd className="hidden sm:inline-flex h-6 items-center gap-1 rounded border border-border bg-muted px-2 text-xs text-muted-foreground">
                  ESC
                </kbd>
                <button
                  onClick={closeSearch}
                  className="p-1 hover:bg-muted rounded-full transition-colors"
                  aria-label="Close search"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Results */}
            <div className="max-h-96 overflow-y-auto">
              {query.length === 0 && (
                <div className="p-6 text-center">
                  <p className="text-muted-foreground mb-4">
                    Start typing to search...
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {["Dior Sauvage", "Creed Aventus", "Fresh", "Woody"].map(
                      (suggestion) => (
                        <button
                          key={suggestion}
                          onClick={() => handleSearch(suggestion)}
                          className="px-3 py-1.5 bg-muted rounded-full text-sm hover:bg-muted/80 transition-colors"
                        >
                          {suggestion}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}

              {isSearching && (
                <div className="p-8 text-center">
                  <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
                </div>
              )}

              {!isSearching && query.length > 1 && results.length === 0 && (
                <div className="p-8 text-center">
                  <p className="text-muted-foreground">
                    No results found for &quot;{query}&quot;
                  </p>
                </div>
              )}

              {!isSearching && results.length > 0 && (
                <div className="p-2">
                  {results.slice(0, 6).map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      onClick={closeSearch}
                      className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors group"
                    >
                      <div className="relative w-14 h-14 rounded-md overflow-hidden bg-muted flex-shrink-0">
                        <Image
                          src={product.images[0] || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
                          {product.name}
                        </h4>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {product.inspiredBy
                            ? `Inspired by ${product.inspiredBy}`
                            : product.collection}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">
                          ${product.price.toFixed(2)}
                        </p>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors ml-auto" />
                      </div>
                    </Link>
                  ))}

                  {results.length > 6 && (
                    <Link
                      href={`/search?q=${encodeURIComponent(query)}`}
                      onClick={closeSearch}
                      className="flex items-center justify-center gap-2 p-4 text-primary hover:underline"
                    >
                      View all {results.length} results
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
