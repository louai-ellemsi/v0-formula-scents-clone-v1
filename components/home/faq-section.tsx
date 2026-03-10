"use client";

import { motion } from "framer-motion";
import { faqItems } from "@/lib/data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQSection() {
  return (
    <section id="faq" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">
              Got questions? We&apos;ve got answers.
            </p>
          </motion.div>

          {/* FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border border-border rounded-lg px-6 bg-card"
                >
                  <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline py-4">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          {/* Comparison Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <h3 className="text-2xl font-bold text-foreground text-center mb-8">
              What Makes Formula Scents Special?
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="p-4 text-left border-b border-border text-foreground">
                      Feature
                    </th>
                    <th className="p-4 text-center border-b border-border bg-primary/10">
                      <span className="text-primary font-bold">
                        Formula Scents
                      </span>
                    </th>
                    <th className="p-4 text-center border-b border-border text-muted-foreground">
                      Other Brands
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: "Scent Duration", fs: "4-6 weeks", other: "1-2 weeks" },
                    { feature: "Fragrance Quality", fs: "Premium Oils", other: "Synthetic" },
                    { feature: "Designer Inspired", fs: "Yes", other: "No" },
                    { feature: "Refillable", fs: "Yes", other: "No" },
                    { feature: "Car Safe", fs: "100%", other: "Varies" },
                    { feature: "Satisfaction Guarantee", fs: "30 Days", other: "None" },
                  ].map((row, index) => (
                    <tr key={index}>
                      <td className="p-4 border-b border-border text-foreground">
                        {row.feature}
                      </td>
                      <td className="p-4 text-center border-b border-border bg-primary/5 text-primary font-semibold">
                        {row.fs}
                      </td>
                      <td className="p-4 text-center border-b border-border text-muted-foreground">
                        {row.other}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
