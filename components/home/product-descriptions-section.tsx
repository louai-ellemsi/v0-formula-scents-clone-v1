"use client";

import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/lib/data";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export function ProductDescriptionsSection() {
  const featuredProducts = products.slice(0, 5);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const autoPlayTimerRef = useRef<NodeJS.Timeout>();

  const currentProduct = featuredProducts[currentIndex];

  // Auto-play effect
  useEffect(() => {
    if (!isAutoPlaying || isHovered) {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
      return;
    }

    autoPlayTimerRef.current = setInterval(() => {
      handleNext();
    }, 6000);

    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [currentIndex, isAutoPlaying, isHovered]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % featuredProducts.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex(
      (prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length
    );
  };

  const handleDotClick = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Touch/swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) handleNext();
    if (isRightSwipe) handlePrev();

    setTouchStart(null);
    setTouchEnd(null);
  };

  // Animation variants
  const backgroundVariants = {
    enter: { opacity: 0, scale: 1.1 },
    center: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  };

  const fragranceImageVariants = {
    enter: (dir: number) => ({
      scale: 0.8,
      opacity: 0,
      rotateY: dir === 1 ? -15 : 15,
    }),
    center: {
      scale: 1,
      opacity: 1,
      rotateY: 0,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    exit: (dir: number) => ({
      scale: 0.9,
      opacity: 0,
      rotateY: dir === 1 ? 15 : -15,
      transition: { duration: 0.4 },
    }),
  };

  const textVariants = {
    enter: { y: 50, opacity: 0, filter: "blur(10px)" },
    center: {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: { duration: 0.4 },
    },
  };

  const staggerContainer = {
    center: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  return (
    <section
      id="featured-section"
      className="py-12 lg:py-24 bg-background overflow-hidden"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured fragrances"
    >
      <div className="container mx-auto px-4 lg:px-6">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-2">
            FEATURED FRAGRANCES
          </h2>
          <p className="text-muted-foreground text-lg">
            Discover what makes our products exceptional
          </p>
        </div>

        {/* Main Carousel Container */}
        <div
          className="relative mx-auto max-w-6xl"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Layer 1: Background Animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`bg-${currentIndex}`}
              variants={backgroundVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 -z-10 rounded-3xl overflow-hidden"
            >
              <img
                src={currentProduct.images[1] || currentProduct.images[0]}
                alt=""
                className="w-full h-full object-cover blur-2xl scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
            </motion.div>
          </AnimatePresence>

          {/* Layer 2 & 3: Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center py-12 lg:py-24">
            {/* Left: Text Content */}
            <div className="flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`content-${currentIndex}`}
                  variants={staggerContainer}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="space-y-6"
                >
                  {/* Category */}
                  <motion.div
                    variants={textVariants}
                    className="inline-block"
                  >
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold uppercase tracking-wider">
                      {currentProduct.collection || "Featured"}
                    </span>
                  </motion.div>

                  {/* Fragrance Name */}
                  <motion.h3
                    variants={textVariants}
                    className="text-5xl lg:text-6xl font-bold text-foreground leading-tight"
                  >
                    {currentProduct.name}
                  </motion.h3>

                  {/* Description */}
                  <motion.p
                    variants={textVariants}
                    className="text-lg text-foreground/75 leading-relaxed max-w-lg"
                  >
                    {currentProduct.description}
                  </motion.p>

                  {/* Scent Notes */}
                  {currentProduct.scentNotes && (
                    <motion.div
                      variants={textVariants}
                      className="space-y-3 py-6 border-y border-border/20"
                    >
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                          Top Notes
                        </p>
                        <p className="text-foreground/80">
                          {currentProduct.scentNotes.top.join(", ")}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                          Base Notes
                        </p>
                        <p className="text-foreground/80">
                          {currentProduct.scentNotes.base.join(", ")}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* Price & CTA */}
                  <motion.div
                    variants={textVariants}
                    className="flex items-center gap-6 pt-4"
                  >
                    <p className="text-4xl font-bold text-foreground">
                      ${currentProduct.price.toFixed(2)}
                    </p>
                    <Link href={`/products/${currentProduct.slug}`}>
                      <button
                        className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all active:scale-95"
                        aria-label={`View ${currentProduct.name} details`}
                      >
                        View Details
                      </button>
                    </Link>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Product Image */}
            <div className="relative h-96 lg:h-[600px] perspective">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`image-${currentIndex}`}
                  custom={direction}
                  variants={fragranceImageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute inset-0 rounded-3xl overflow-hidden"
                  style={{ perspective: "1200px" }}
                >
                  <img
                    src={currentProduct.images[0]}
                    alt={currentProduct.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 lg:translate-x-0 z-20 p-2 lg:p-3 rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground text-foreground transition-all active:scale-90"
            aria-label="Previous fragrance"
          >
            <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 lg:translate-x-0 z-20 p-2 lg:p-3 rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground text-foreground transition-all active:scale-90"
            aria-label="Next fragrance"
          >
            <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>
        </div>

        {/* Dot Indicators */}
        <motion.div
          className="mt-12 flex justify-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {featuredProducts.map((_, idx) => (
            <motion.button
              key={idx}
              onClick={() => handleDotClick(idx)}
              className={`rounded-full transition-all ${
                idx === currentIndex
                  ? "bg-primary w-4 h-4"
                  : "bg-muted w-2 h-2 hover:bg-muted/80"
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`View fragrance ${idx + 1}`}
              aria-current={idx === currentIndex ? "true" : "false"}
            />
          ))}
        </motion.div>

        {/* Product Counter */}
        <div className="mt-8 text-center text-muted-foreground text-sm">
          <p>
            {currentIndex + 1} <span className="text-foreground/50">/ {featuredProducts.length}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
