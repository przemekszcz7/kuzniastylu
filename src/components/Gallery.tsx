import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GALLERY_ITEMS, GalleryItem, COMPANY_INFO } from "../data";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

export default function Gallery() {
  const [activeImageIdx, setActiveImageIdx] = useState<number | null>(null);

  const filteredItems = GALLERY_ITEMS;

  // Handle keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeImageIdx === null) return;
      if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "Escape") {
        setActiveImageIdx(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeImageIdx]);

  const handlePrev = () => {
    if (activeImageIdx === null) return;
    const prevIdx = activeImageIdx === 0 ? filteredItems.length - 1 : activeImageIdx - 1;
    setActiveImageIdx(prevIdx);
  };

  const handleNext = () => {
    if (activeImageIdx === null) return;
    const nextIdx = activeImageIdx === filteredItems.length - 1 ? 0 : activeImageIdx + 1;
    setActiveImageIdx(nextIdx);
  };

  return (
    <section id="galeria" className="relative py-24 sm:py-32 bg-[#030303] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="h-[1px] w-8 bg-gold-premium" />
              <span className="font-sans text-xs uppercase tracking-[0.3em] font-medium text-gold-premium">
                Portfolio rzemiosła
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase text-white tracking-tight">
              Galeria Realizacji
            </h2>
          </div>
        </div>

        {/* Gallery Image Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6 }}
                onClick={() => setActiveImageIdx(index)}
                className="relative group cursor-pointer aspect-square bg-[#111] overflow-hidden border border-white/5 shadow-lg shadow-black/80 hover:border-gold-premium/45 transition-colors duration-300"
              >
                {/* Image */}
                <img
                  src={item.url}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                {/* Hover Details overlay - No caption text, only premium centered zoom indicator */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  <div className="p-3 bg-black/85 backdrop-blur-md border border-gold-premium/20 transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    <Maximize2 className="w-5 h-5 text-gold-premium" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activeImageIdx !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-10"
            >
              {/* Top Bar inside Lightbox */}
              <div className="absolute top-4 left-0 w-full px-6 flex items-center justify-between z-10">
                <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-gray-400">
                  {activeImageIdx + 1} z {filteredItems.length}
                </span>
                <button
                  onClick={() => setActiveImageIdx(null)}
                  className="p-2 bg-white/5 hover:bg-white/10 text-white hover:text-gold-premium border border-white/10 hover:border-gold-premium/40 transition-all rounded-none cursor-pointer"
                  aria-label="Zamknij"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Central Lightbox slider layout */}
              <div className="relative w-full max-w-5xl flex items-center justify-between">
                {/* Left arrow */}
                <button
                  onClick={handlePrev}
                  className="absolute left-2 md:-left-16 z-20 p-3 bg-black/60 hover:bg-gold-premium text-white hover:text-black border border-white/10 hover:border-transparent transition-all rounded-none cursor-pointer"
                  aria-label="Poprzedni"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Main active image view with animative entrance */}
                <div className="w-full flex justify-center items-center py-10 px-4">
                  <motion.div
                    key={activeImageIdx}
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="relative max-h-[75vh] max-w-full overflow-hidden border border-gold-premium/20 shadow-2xl bg-black flex items-center justify-center"
                  >
                    <img
                      src={filteredItems[activeImageIdx].url}
                      alt="Galeria"
                      referrerPolicy="no-referrer"
                      className="object-contain max-h-[75vh] w-auto max-w-full"
                    />
                  </motion.div>
                </div>

                {/* Right arrow */}
                <button
                  onClick={handleNext}
                  className="absolute right-2 md:-right-16 z-20 p-3 bg-black/60 hover:bg-gold-premium text-white hover:text-black border border-white/10 hover:border-transparent transition-all rounded-none cursor-pointer"
                  aria-label="Następny"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Thumbnail slidebar */}
              <div className="hidden md:flex gap-2.5 mt-8 overflow-x-auto max-w-xl px-4 py-2 border-t border-white/5 scrollbar-thin">
                {filteredItems.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative w-14 h-14 shrink-0 overflow-hidden border transition-all ${
                      idx === activeImageIdx
                        ? "border-gold-premium scale-105 opacity-100"
                        : "border-white/10 opacity-40 hover:opacity-80"
                    }`}
                  >
                    <img
                      src={item.url}
                      alt="Miniaturka"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
