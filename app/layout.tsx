import React, { Suspense } from "react"
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { SearchModal } from "@/components/layout/search-modal";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Formula Scents - Premium Car Air Fresheners",
    template: "%s | Formula Scents",
  },
  description:
    "Premium car air fresheners inspired by luxury designer fragrances. Made by car guys, for car guys. Free shipping on orders over $30.",
  keywords: [
    "car air freshener",
    "car scent",
    "luxury fragrance",
    "Dior Sauvage",
    "Creed Aventus",
    "car accessories",
  ],
  authors: [{ name: "Formula Scents" }],
  creator: "Formula Scents",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://formulascents.com",
    siteName: "Formula Scents",
    title: "Formula Scents - Premium Car Air Fresheners",
    description:
      "Premium car air fresheners inspired by luxury designer fragrances. Made by car guys, for car guys.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Formula Scents",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Formula Scents - Premium Car Air Fresheners",
    description:
      "Premium car air fresheners inspired by luxury designer fragrances.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
    generator: 'v0.app'
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} font-sans antialiased bg-background text-foreground`}>
        <Suspense fallback={null}>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <CartDrawer />
          <SearchModal />
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}
