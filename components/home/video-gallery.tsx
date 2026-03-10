"use client";

import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { products } from "@/lib/data";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface VideoItem {
  id: number;
  thumbnail: string;
  videoUrl: string;
  title: string;
  description: string;
}

export function VideoGallery() {
  const videoItems: VideoItem[] = [
    {
      id: 1,
      thumbnail: products[0]?.images[0] || "/placeholder.jpg",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      title: "Product Showcase",
      description: "Discover our premium fragrance collection",
    },
    {
      id: 2,
      thumbnail: products[1]?.images[0] || "/placeholder.jpg",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      title: "Customer Reviews",
      description: "See what our customers love about Formula Scents",
    },
    {
      id: 3,
      thumbnail: products[2]?.images[0] || "/placeholder.jpg",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      title: "Behind the Scenes",
      description: "Explore our craftsmanship and quality",
    },
  ];

  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);
  const [isAutoplayActive, setIsAutoplayActive] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const videoRefs = useRef<{ [key: number]: HTMLIFrameElement | null }>({});
  const autoplayTimeoutRef = useRef<NodeJS.Timeout>();

  // Detect mobile view
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Autoplay first video on mobile on mount
  useEffect(() => {
    if (isMobile && isAutoplayActive) {
      setMobileActiveIndex(0);
    }
  }, [isMobile, isAutoplayActive]);

  // Handle video scroll on mobile
  const handleMobileScroll = (direction: "prev" | "next") => {
    setIsAutoplayActive(false);
    if (direction === "next") {
      setMobileActiveIndex((prev) =>
        prev === videoItems.length - 1 ? 0 : prev + 1
      );
    } else {
      setMobileActiveIndex((prev) =>
        prev === 0 ? videoItems.length - 1 : prev - 1
      );
    }
  };

  useEffect(() => {
    // Stop all videos when hover ends on desktop
    if (hoveredId === null) {
      Object.values(videoRefs.current).forEach((ref) => {
        if (ref) {
          ref.src = ref.src; // Reset iframe to stop video
        }
      });
    }
  }, [hoveredId]);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-2">
            WATCH & DISCOVER
          </h2>
          <p className="text-muted-foreground text-lg">
            {isMobile
              ? "Swipe to explore our videos"
              : "Hover over videos to watch them play"}
          </p>
        </div>

        {/* Desktop: Grid Layout */}
        <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {videoItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative rounded-xl overflow-hidden bg-muted h-80 lg:h-96 shadow-lg hover:shadow-2xl transition-shadow duration-300">
                {/* Thumbnail */}
                <motion.img
                  src={item.thumbnail}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  animate={{ opacity: hoveredId === item.id ? 0 : 1 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Video Iframe */}
                {hoveredId === item.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0"
                  >
                    <iframe
                      ref={(el) => {
                        if (el) videoRefs.current[item.id] = el;
                      }}
                      width="100%"
                      height="100%"
                      src={`${item.videoUrl}?autoplay=1`}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </motion.div>
                )}

                {/* Hover Overlay */}
                {hoveredId !== item.id && (
                  <motion.div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
                )}

                {/* Info Overlay */}
                {hoveredId !== item.id && (
                  <motion.div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-foreground/80 to-transparent">
                    <h3 className="text-lg font-bold text-background mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-background/80">{item.description}</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile: Circular Carousel Slider */}
        {isMobile && (
          <div className="lg:hidden">
            <div className="relative flex items-center justify-center gap-4 mb-8">
              {/* Left Arrow */}
              <button
                onClick={() => handleMobileScroll("prev")}
                className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors z-10"
                aria-label="Previous video"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Circular Video Slider */}
              <motion.div
                className="flex-1 max-w-md"
                layout
              >
                <div className="relative rounded-2xl overflow-hidden bg-muted h-80 shadow-lg">
                  {/* Active Video Thumbnail */}
                  <motion.img
                    key={`${mobileActiveIndex}-thumb`}
                    src={videoItems[mobileActiveIndex].thumbnail}
                    alt={videoItems[mobileActiveIndex].title}
                    className="absolute inset-0 w-full h-full object-cover"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Auto-playing Video (First Load) */}
                  {mobileActiveIndex === 0 && isAutoplayActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      className="absolute inset-0"
                    >
                      <iframe
                        width="100%"
                        height="100%"
                        src={`${videoItems[0].videoUrl}?autoplay=1`}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    </motion.div>
                  )}

                  {/* Info Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-foreground/90 to-transparent">
                    <h3 className="text-lg font-bold text-background mb-1">
                      {videoItems[mobileActiveIndex].title}
                    </h3>
                    <p className="text-xs text-background/80">
                      {videoItems[mobileActiveIndex].description}
                    </p>
                  </div>

                  {/* Circular Indicators */}
                  <div className="absolute top-4 right-4 flex gap-2">
                    {videoItems.map((_, idx) => (
                      <motion.div
                        key={idx}
                        className={`w-2 h-2 rounded-full transition-all ${
                          idx === mobileActiveIndex
                            ? "bg-primary w-3"
                            : "bg-background/50"
                        }`}
                        animate={{
                          scale: idx === mobileActiveIndex ? 1.2 : 1,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Right Arrow */}
              <button
                onClick={() => handleMobileScroll("next")}
                className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors z-10"
                aria-label="Next video"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Dot Indicators for Mobile */}
            <div className="flex justify-center gap-2">
              {videoItems.map((_, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => {
                    setMobileActiveIndex(idx);
                    setIsAutoplayActive(false);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    idx === mobileActiveIndex
                      ? "bg-primary w-6"
                      : "bg-muted w-2"
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
