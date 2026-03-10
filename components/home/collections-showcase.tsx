"use client";

import { motion } from "framer-motion";
import { products } from "@/lib/data";
import Link from "next/link";

export function CollectionsShowcase() {
  const collectionCards = [
    {
      id: 1,
      title: "Coming Soon",
      image: products[0]?.images[0],
      isComingSoon: true,
    },
    {
      id: 2,
      title: "Nitroscent",
      image: products[0]?.images[0],
      isComingSoon: false,
      href: "/collections/nitroscent-collection",
    },
    {
      id: 3,
      title: "Inspired",
      image: products[1]?.images[0],
      isComingSoon: false,
      href: "/collections/inspired-collection",
    },
    {
      id: 4,
      title: "Coming Soon",
      image: products[2]?.images[0],
      isComingSoon: true,
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-2">
            ALL COLLECTIONS
          </h2>
          <p className="text-muted-foreground text-lg">
            Discover our curated selection of premium fragrances
          </p>
        </div>

        {/* 4 Card Single Row Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {collectionCards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={index === 1 || index === 2 ? "lg:ring-2 lg:ring-primary/20 lg:rounded-lg lg:ring-offset-4 lg:ring-offset-background" : ""}
            >
              {card.isComingSoon ? (
                <div className="relative group h-72 overflow-hidden rounded-lg flex items-center justify-center cursor-pointer">
                  {/* Blurred background image */}
                  <img
                    src={card.image || "/placeholder.jpg"}
                    alt="Coming Soon"
                    className="absolute inset-0 w-full h-full object-cover blur-2xl scale-105"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-foreground/40 group-hover:bg-foreground/50 transition-colors duration-300" />

                  {/* Text */}
                  <div className="relative z-10 text-center">
                    <h3 className="text-2xl lg:text-3xl font-bold text-background mb-1">
                      Coming Soon
                    </h3>
                    <p className="text-background/90 text-xs lg:text-sm">
                      Something special is brewing
                    </p>
                  </div>
                </div>
              ) : (
                <Link href={card.href || "#"}>
                  <div className="relative group h-72 overflow-hidden rounded-lg">
                    {/* Image */}
                    <img
                      src={card.image || "/placeholder.jpg"}
                      alt={card.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Text */}
                    <div className="absolute inset-0 flex items-end p-5 bg-gradient-to-t from-foreground/60 to-transparent">
                      <h3 className="text-xl lg:text-2xl font-bold text-background group-hover:translate-y-0 translate-y-1 transition-transform duration-300">
                        {card.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
