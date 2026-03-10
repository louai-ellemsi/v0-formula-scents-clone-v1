"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/data";

export function ForHimHerSection() {
  // Products filtered by gender
  const himProduct = products.find(p => p.tags?.includes("masculine")) || products[1];
  const herProduct = products.find(p => p.tags?.includes("floral")) || products[3];

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Desktop: Split Layout with Gradient Transition */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-0 h-[600px] rounded-2xl overflow-hidden">
          {/* FOR HIM - Left Side */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="group relative cursor-pointer"
          >
            {/* Background with masculine color */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-800" />
            
            {/* Subtle geometric pattern overlay */}
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                    <circle cx="20" cy="20" r="2" fill="currentColor" className="text-white/40" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#dots)" />
              </svg>
            </div>

            {/* Product Image - Subtle overlay */}
            <img
              src={himProduct?.images[0] || "/placeholder.jpg"}
              alt="For Him"
              className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-700"
            />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-start justify-end p-12">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h3 className="text-5xl font-bold text-white mb-4">
                  FOR HIM
                </h3>
                <p className="text-white/90 text-base mb-6 max-w-sm leading-relaxed">
                  Bold, powerful, and undeniably masculine. Elevate your presence with
                  fragrances inspired by legendary scents.
                </p>
                <Link href="/collections/inspired-collection">
                  <button className="flex items-center gap-2 text-white font-medium group/btn hover:gap-3 transition-all">
                    Shop Now
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Gradient Transition Center */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400 opacity-60" />

          {/* FOR HER - Right Side */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="group relative cursor-pointer"
          >
            {/* Background with feminine color */}
            <div className="absolute inset-0 bg-gradient-to-l from-pink-100 via-purple-100 to-rose-100" />
            
            {/* Subtle geometric pattern overlay */}
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="lines" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <line x1="0" y1="0" x2="20" y2="20" stroke="currentColor" strokeWidth="0.5" className="text-gray-800" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#lines)" />
              </svg>
            </div>

            {/* Product Image - Subtle overlay */}
            <img
              src={herProduct?.images[0] || "/placeholder.jpg"}
              alt="For Her"
              className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-35 transition-opacity duration-700"
            />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-start justify-end p-12">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h3 className="text-5xl font-bold text-slate-900 mb-4">
                  FOR HER
                </h3>
                <p className="text-slate-700 text-base mb-6 max-w-sm leading-relaxed">
                  Elegant, sophisticated, and captivating. Discover fragrances that
                  celebrate your unique essence and beauty.
                </p>
                <Link href="/collections/synthetic-collection">
                  <button className="flex items-center gap-2 text-slate-900 font-medium group/btn hover:gap-3 transition-all">
                    Shop Now
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Mobile: Stacked Layout */}
        <div className="lg:hidden grid grid-cols-1 gap-6">
          {/* FOR HIM */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="group relative h-96 rounded-xl overflow-hidden cursor-pointer bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800"
          >
            <img
              src={himProduct?.images[0] || "/placeholder.jpg"}
              alt="For Him"
              className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-35 transition-opacity duration-700"
            />

            <div className="absolute inset-0 flex flex-col items-start justify-end p-8">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h3 className="text-3xl font-bold text-white mb-3">
                  FOR HIM
                </h3>
                <p className="text-white/90 text-sm mb-4 leading-relaxed">
                  Bold, powerful, and undeniably masculine. Elevate your presence with
                  fragrances inspired by legendary scents.
                </p>
                <Link href="/collections/inspired-collection">
                  <button className="flex items-center gap-2 text-white font-medium text-sm group/btn hover:gap-3 transition-all">
                    Shop Now
                    <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* FOR HER */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="group relative h-96 rounded-xl overflow-hidden cursor-pointer bg-gradient-to-br from-pink-100 via-purple-100 to-rose-100"
          >
            <img
              src={herProduct?.images[0] || "/placeholder.jpg"}
              alt="For Her"
              className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-35 transition-opacity duration-700"
            />

            <div className="absolute inset-0 flex flex-col items-start justify-end p-8">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h3 className="text-3xl font-bold text-slate-900 mb-3">
                  FOR HER
                </h3>
                <p className="text-slate-700 text-sm mb-4 leading-relaxed">
                  Elegant, sophisticated, and captivating. Discover fragrances that
                  celebrate your unique essence and beauty.
                </p>
                <Link href="/collections/synthetic-collection">
                  <button className="flex items-center gap-2 text-slate-900 font-medium text-sm group/btn hover:gap-3 transition-all">
                    Shop Now
                    <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
