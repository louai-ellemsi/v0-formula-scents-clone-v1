"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/data";

export function ElevateDriveSection() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true }}
              >
                <span className="text-primary font-semibold text-sm tracking-widest uppercase">
                  Premium Experience
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                className="text-5xl lg:text-6xl font-bold text-foreground leading-tight"
              >
                ELEVATE YOUR DRIVE
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="text-lg text-foreground/70 leading-relaxed"
              >
                Transform your driving experience with our meticulously crafted fragrances.
                Each scent is a carefully balanced formula of premium ingredients, designed
                to elevate your mood and create an unforgettable atmosphere in your vehicle.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="text-base text-foreground/60 leading-relaxed"
              >
                Inspired by luxury designer fragrances, our formulas deliver lasting
                sophistication. From bold and masculine to elegant and refined, discover
                the perfect scent that matches your personality and style.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
                className="flex items-center gap-2 pt-4"
              >
                <div className="flex gap-3">
                  <Link href="/collections/all">
                    <button className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                      Shop Now
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </Link>
                  <Link href="/about">
                    <button className="inline-flex items-center gap-2 border border-foreground/20 text-foreground px-8 py-3 rounded-lg font-semibold hover:bg-muted transition-colors">
                      Learn More
                    </button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative h-96 lg:h-[600px] rounded-xl overflow-hidden group"
          >
            <img
              src={products[4]?.images[0] || "/placeholder.jpg"}
              alt="Premium fragrance"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent" />

            {/* Decorative Floating Elements */}
            <motion.div
              animate={{ y: [0, 20, 0], x: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute top-8 right-8 w-32 h-32 bg-primary/20 rounded-full blur-2xl"
            />
            <motion.div
              animate={{ y: [0, -20, 0], x: [0, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, delay: 1 }}
              className="absolute bottom-16 left-8 w-40 h-40 bg-primary/15 rounded-full blur-3xl"
            />

            {/* Content Badge */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="text-center backdrop-blur-sm bg-background/20 rounded-2xl p-8"
              >
                <div className="text-5xl lg:text-6xl font-bold text-background/90 mb-3">
                  ✦
                </div>
                <p className="text-background text-lg font-light tracking-widest">
                  PREMIUM QUALITY
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
