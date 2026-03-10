"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  ChevronDown,
  User,
  Globe,
} from "lucide-react";
import { useCartStore, useSearchStore } from "@/lib/store";
import { collections } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(false);
  const [language, setLanguage] = useState<"en" | "fr">("en");

  const { openCart, getItemCount } = useCartStore();
  const { openSearch } = useSearchStore();
  const itemCount = getItemCount();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openSearch]);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-primary text-primary-foreground text-center py-2 text-sm font-medium overflow-hidden">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="whitespace-nowrap inline-flex gap-16"
        >
          <span>FREE SHIPPING ON ORDERS $30+</span>
          <span>BUY 2 GET 1 FREE; NOW LIVE (ADD 3 TO CART)</span>
          <span>FREE SHIPPING ON ORDERS $30+</span>
          <span>BUY 2 GET 1 FREE; NOW LIVE (ADD 3 TO CART)</span>
          <span>FREE SHIPPING ON ORDERS $30+</span>
          <span>BUY 2 GET 1 FREE; NOW LIVE (ADD 3 TO CART)</span>
          <span>FREE SHIPPING ON ORDERS $30+</span>
          <span>BUY 2 GET 1 FREE; NOW LIVE (ADD 3 TO CART)</span>
        </motion.div>
      </div>

      {/* Main Navbar */}
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300 border-b",
          isScrolled
            ? "bg-background/98 backdrop-blur-sm shadow-sm border-border"
            : "bg-background border-border"
        )}
      >
        <nav className="container mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Left: Mobile Menu + Logo */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden p-1"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5 text-foreground" />
              </button>

              {/* Logo */}
              <Link href="/" className="flex items-center">
                <span className="text-lg font-bold tracking-tight text-foreground">
                  FORMULA<span className="text-primary">SCENTS</span>
                </span>
              </Link>
            </div>

            {/* Center: Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <Link
                href="/collections/all"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200"
              >
                All Products
              </Link>

              {/* Collections Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setIsCollectionsOpen(true)}
                onMouseLeave={() => setIsCollectionsOpen(false)}
              >
                <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors duration-200">
                  Collections
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 transition-transform duration-200",
                      isCollectionsOpen && "rotate-180"
                    )}
                  />
                </button>

                <AnimatePresence>
                  {isCollectionsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-2 w-56 bg-background border border-border rounded-md shadow-md overflow-hidden"
                    >
                      {collections.map((collection) => (
                        <Link
                          key={collection.id}
                          href={`/collections/${collection.slug}`}
                          className="block px-4 py-3 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors"
                        >
                          {collection.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/collections/bundles"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200"
              >
                Packs
              </Link>

              <Link
                href="/contact"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200"
              >
                Contact
              </Link>

              <Link
                href="/about"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200"
              >
                About Us
              </Link>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-1 lg:gap-2">
              {/* Language Selector */}
              <div className="relative group hidden lg:block">
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex items-center gap-2 text-sm text-foreground hover:text-primary"
                >
                  <Globe className="w-4 h-4" />
                  <span>{language === "en" ? "English" : "Français"}</span>
                  <ChevronDown className="w-3 h-3" />
                </Button>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 0, y: 8 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute right-0 mt-1 w-40 bg-background border border-border rounded-md shadow-md overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto"
                >
                  <button
                    onClick={() => setLanguage("en")}
                    className={cn(
                      "w-full text-left px-4 py-2 text-sm transition-colors",
                      language === "en"
                        ? "bg-muted text-primary font-medium"
                        : "text-foreground hover:bg-muted"
                    )}
                  >
                    English
                  </button>
                  <button
                    onClick={() => setLanguage("fr")}
                    className={cn(
                      "w-full text-left px-4 py-2 text-sm transition-colors",
                      language === "fr"
                        ? "bg-muted text-primary font-medium"
                        : "text-foreground hover:bg-muted"
                    )}
                  >
                    Français
                  </button>
                </motion.div>
              </div>

              {/* Search */}
              <Button
                variant="ghost"
                size="icon"
                onClick={openSearch}
                className="text-foreground hover:text-primary hover:bg-muted"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </Button>

              {/* Cart */}
              <Button
                variant="ghost"
                size="icon"
                onClick={openCart}
                className="relative text-foreground hover:text-primary hover:bg-muted"
                aria-label="Shopping cart"
              >
                <ShoppingBag className="w-4 h-4" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground/10 backdrop-blur-sm z-40"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-background border-r border-border z-50 overflow-y-auto"
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-6">
                  <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                    <span className="text-base font-bold">
                      FORMULA<span className="text-primary">SCENTS</span>
                    </span>
                  </Link>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-label="Close menu"
                    className="p-1"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-1">
                  <Link
                    href="/collections/all"
                    className="block py-3 text-sm font-medium text-foreground hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    All Products
                  </Link>

                  <div className="py-2">
                    <p className="text-xs text-muted-foreground mb-2 px-2">
                      COLLECTIONS
                    </p>
                    {collections.map((collection) => (
                      <Link
                        key={collection.id}
                        href={`/collections/${collection.slug}`}
                        className="block py-2 px-4 text-sm text-foreground hover:text-primary transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {collection.name}
                      </Link>
                    ))}
                  </div>

                  <Link
                    href="/collections/bundles"
                    className="block py-3 text-sm font-medium text-foreground hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Packs
                  </Link>

                  <Link
                    href="/contact"
                    className="block py-3 text-sm font-medium text-foreground hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Contact
                  </Link>

                  <Link
                    href="/about"
                    className="block py-3 text-sm font-medium text-foreground hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    About Us
                  </Link>
                </div>

                <div className="border-t border-border mt-6 pt-4">
                  <div className="mb-4">
                    <p className="text-xs text-muted-foreground mb-2 px-2">
                      LANGUAGE
                    </p>
                    <button
                      onClick={() => setLanguage("en")}
                      className={cn(
                        "w-full text-left px-4 py-2 text-sm rounded transition-colors",
                        language === "en"
                          ? "bg-muted text-primary font-medium"
                          : "text-foreground hover:bg-muted"
                      )}
                    >
                      English
                    </button>
                    <button
                      onClick={() => setLanguage("fr")}
                      className={cn(
                        "w-full text-left px-4 py-2 text-sm rounded transition-colors",
                        language === "fr"
                          ? "bg-muted text-primary font-medium"
                          : "text-foreground hover:bg-muted"
                      )}
                    >
                      Français
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
