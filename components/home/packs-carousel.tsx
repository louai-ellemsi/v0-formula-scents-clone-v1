"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { products } from "@/lib/data";
import Link from "next/link";

export function PacksCarousel() {
  const [isHovered, setIsHovered] = useState(false);
  // Use all products as packs for testing
  const packs = products.slice(0, 8);

  // Duplicate items for infinite scroll
  const displayPacks = [...packs, ...packs, ...packs];

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-2">
            ALL PACKS
          </h2>
          <p className="text-muted-foreground text-lg">
            Carefully curated bundles for the ultimate experience
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="relative w-full overflow-hidden py-4"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <motion.div
            className="flex gap-6"
            initial={{ x: 0 }}
            animate={{ x: isHovered ? 0 : -2000 }}
            transition={{
              duration: isHovered ? 0 : 50,
              repeat: isHovered ? 0 : Infinity,
              ease: "linear",
              repeatType: "loop",
            }}
          >
            {displayPacks.map((pack, index) => (
              <Link key={`${pack.id}-${index}`} href={`/products/${pack.slug}`}>
                <motion.div
                  className="flex-shrink-0 w-64 lg:w-72 group cursor-pointer"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 h-full flex flex-col border border-border/40">
                    {/* Image Container */}
                    <div className="relative w-full h-72 overflow-hidden bg-muted">
                      <img
                        src={pack.images[0] || "/placeholder.jpg"}
                        alt={pack.name}
                        className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-500"
                      />

                      {/* Floating accent overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-base font-bold text-foreground mb-1 line-clamp-2 group-hover:text-primary transition-colors">
                        {pack.name}
                      </h3>
                      
                      <p className="text-xs text-muted-foreground mb-4 line-clamp-2">
                        {pack.collection}
                      </p>

                      {/* Price */}
                      <div className="mt-auto">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-bold text-foreground">
                            ${pack.price.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 mt-2">
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <div
                                key={i}
                                className={`w-3 h-3 rounded-full ${
                                  i < Math.floor(pack.rating)
                                    ? "bg-primary"
                                    : "bg-muted"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-muted-foreground ml-2">
                            {pack.reviewCount}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </motion.div>

          {/* Gradient fade edges - responsive sizing */}
          <div className="absolute top-0 left-0 w-16 lg:w-32 h-full bg-gradient-to-r from-background via-background/80 to-transparent pointer-events-none z-20" />
          <div className="absolute top-0 right-0 w-16 lg:w-32 h-full bg-gradient-to-l from-background via-background/80 to-transparent pointer-events-none z-20" />
        </div>
      </div>
    </section>
  );
}
