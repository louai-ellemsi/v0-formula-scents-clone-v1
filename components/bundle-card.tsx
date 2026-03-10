"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import type { Bundle } from "@/lib/types";
import { Button } from "@/components/ui/button";

interface BundleCardProps {
  bundle: Bundle;
}

export function BundleCard({ bundle }: BundleCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Link href={`/bundles/${bundle.slug}`}>
        <div className="group relative overflow-hidden rounded-lg bg-card border border-border">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={bundle.image || "/placeholder.svg"}
              alt={bundle.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Savings Badge */}
            <div className="absolute top-3 left-3">
              <span className="px-3 py-1 bg-green-600 text-white text-sm font-bold rounded">
                SAVE ${bundle.savings.toFixed(0)}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors mb-2">
              {bundle.name}
            </h3>
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
              {bundle.description}
            </p>

            {/* Price */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xl font-bold text-foreground">
                ${bundle.price.toFixed(2)}
              </span>
              <span className="text-muted-foreground line-through">
                ${bundle.originalPrice.toFixed(2)}
              </span>
            </div>

            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </Button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
