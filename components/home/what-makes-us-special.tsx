"use client";

import { motion } from "framer-motion";
import { Leaf, Zap, Award, Heart } from "lucide-react";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export function WhatMakesUsSpecial() {
  const features: Feature[] = [
    {
      icon: <Award className="w-12 h-12" />,
      title: "Craftsmanship",
      description:
        "Meticulously crafted fragrances inspired by luxury designer scents, formulated with precision for perfection.",
    },
    {
      icon: <Leaf className="w-12 h-12" />,
      title: "Sustainability",
      description:
        "Eco-friendly packaging and responsibly sourced ingredients that respect our planet.",
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Longevity",
      description:
        "Premium formulations that deliver long-lasting fragrance performance in your vehicle.",
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Quality",
      description:
        "Only the finest ingredients combined with years of expertise to create exceptional products.",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 lg:mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-bold text-foreground mb-4">
            WHAT MAKES US SPECIAL
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground text-lg mt-6">
            Excellence in every bottle
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              className="flex gap-6 lg:gap-8"
            >
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="flex-shrink-0 w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground shadow-lg"
              >
                {feature.icon}
              </motion.div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 pt-20 border-t border-border"
        >
          {[
            { number: "10K+", label: "Happy Customers" },
            { number: "50+", label: "Unique Scents" },
            { number: "99%", label: "Satisfaction Rate" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h4 className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                {stat.number}
              </h4>
              <p className="text-foreground/70 text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-foreground/60 text-sm uppercase tracking-widest mb-4">
            Trusted by car enthusiasts worldwide
          </p>
          <div className="flex items-center justify-center gap-6 lg:gap-10 flex-wrap">
            {["Certified", "Eco-Friendly", "Premium Quality"].map((badge) => (
              <div
                key={badge}
                className="px-6 py-2 rounded-full border border-border bg-card text-sm font-medium text-foreground"
              >
                {badge}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
