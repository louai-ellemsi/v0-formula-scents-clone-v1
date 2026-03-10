import { HeroSection } from "@/components/home/hero-section";
import { CollectionsShowcase } from "@/components/home/collections-showcase";
import { ForHimHerSection } from "@/components/home/for-him-her-section";
import { PacksCarousel } from "@/components/home/packs-carousel";
import { ProductDescriptionsSection } from "@/components/home/product-descriptions-section";
import { ElevateDriveSection } from "@/components/home/elevate-drive-section";
import { VideoGallery } from "@/components/home/video-gallery";
import { WhatMakesUsSpecial } from "@/components/home/what-makes-us-special";
import { FAQSection } from "@/components/home/faq-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CollectionsShowcase />
      <ForHimHerSection />
      <PacksCarousel />
      <ProductDescriptionsSection />
      <ElevateDriveSection />
      <VideoGallery />
      <WhatMakesUsSpecial />
      <FAQSection />
    </>
  );
}
