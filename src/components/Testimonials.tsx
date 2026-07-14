import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS_DATA, Testimonial, COMPANY_INFO } from "../data";
import { Star, ChevronLeft, ChevronRight, MessageSquare, Quote, X, Check, Copy, Flame } from "lucide-react";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(TESTIMONIALS_DATA);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Form states
  const [authorName, setAuthorName] = useState("Klient");
  const [opinionText, setOpinionText] = useState("");
  const [userRating, setUserRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [promoUnlocked, setPromoUnlocked] = useState(false);

  const promoCode = "KUZNIA10OFF";

  // Auto-slide testimonials every 6 seconds
  useEffect(() => {
    if (isModalOpen) return;
    const interval = setInterval(() => {
      handleNext();
    }, 7000);
    return () => clearInterval(interval);
  }, [currentIndex, isModalOpen, testimonials.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(promoCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmitOpinion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !opinionText.trim()) return;

    const newTestimonial: Testimonial = {
      id: Date.now(),
      author: authorName,
      rating: userRating,
      text: opinionText,
      date: new Date().toLocaleDateString("pl-PL"),
      verified: true,
    };

    // Prepend to list
    setTestimonials([newTestimonial, ...testimonials]);
    setCurrentIndex(0); // Show the newly added review
    setFormSubmitted(true);
    setPromoUnlocked(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Reset form states
    setAuthorName("Klient");
    setOpinionText("");
    setUserRating(5);
    setFormSubmitted(false);
    setPromoUnlocked(false);
  };

  return (
    <>
      {/* Testimonials Slider section */}
      <section id="opinie" className="relative py-24 sm:py-32 bg-[#030303] overflow-hidden">
        {/* Background Radial Light Accent */}
        <div className="absolute top-0 right-10 w-96 h-96 bg-gold-premium/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Block */}
          <div className="text-center mb-16 space-y-4">
            <div className="flex items-center justify-center space-x-2">
              <span className="h-[1px] w-8 bg-gold-premium" />
              <span className="font-sans text-xs uppercase tracking-[0.3em] font-medium text-gold-premium">
                Głos Społeczności
              </span>
              <span className="h-[1px] w-8 bg-gold-premium" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
              Opinie Klientów
            </h2>
          </div>

          {/* Testimonial Slider Stage */}
          <div className="relative glass-panel p-8 md:p-14 rounded-none border border-gold-premium/15 bg-black/60 gold-glow min-h-[300px] flex flex-col justify-between">
            {/* Background Decorative Quote Mark */}
            <Quote className="absolute top-6 left-6 w-16 h-16 text-white/[0.02] pointer-events-none shrink-0" />

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Stars */}
                <div className="flex space-x-1 justify-center md:justify-start">
                  {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold-premium text-gold-premium" />
                  ))}
                </div>

                {/* Body Text */}
                <p className="font-sans text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed italic text-center md:text-left">
                  &quot;{testimonials[currentIndex].text}&quot;
                </p>

                {/* Author and Date info - names, dates, and avatar letter removed */}
                <div className="flex flex-col md:flex-row items-center justify-between pt-6 border-t border-white/5 gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-gold-premium/10 border border-gold-premium/40 flex items-center justify-center text-gold-premium">
                      <Check className="w-4 h-4 text-gold-premium" />
                    </div>
                    <div>
                      {testimonials[currentIndex].verified && (
                        <p className="font-sans text-xs text-gold-premium uppercase tracking-widest flex items-center space-x-1 font-semibold">
                          <span>Zweryfikowany Klient Kuźni</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation Controls */}
            <div className="flex items-center justify-center space-x-6 mt-10 border-t border-white/5 pt-6">
              <button
                onClick={handlePrev}
                className="p-2 bg-white/5 hover:bg-gold-premium text-gray-400 hover:text-black border border-white/5 hover:border-transparent transition-all rounded-none cursor-pointer"
                aria-label="Poprzednia opinia"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              {/* Dot Indicators */}
              <div className="flex space-x-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-1.5 h-1.5 rounded-none transition-all duration-300 ${
                      idx === currentIndex ? "w-6 bg-gold-premium" : "bg-white/20"
                    }`}
                    aria-label={`Przejdź do opinii ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className="p-2 bg-white/5 hover:bg-gold-premium text-gray-400 hover:text-black border border-white/5 hover:border-transparent transition-all rounded-none cursor-pointer"
                aria-label="Następna opinia"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Loyalty Program Section (Program Lojalnościowy) */}
      <section id="program-lojalnosciowy" className="relative py-20 bg-black overflow-hidden border-y border-gold-premium/15">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 via-transparent to-amber-500/5 pointer-events-none" />
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="glass-panel p-8 md:p-12 border border-gold-premium/30 bg-gradient-to-br from-black via-[#0a0a09] to-black/90 text-center space-y-6 max-w-4xl mx-auto shadow-2xl shadow-amber-500/5">
            
            <div className="inline-flex items-center space-x-2 bg-gold-premium/10 border border-gold-premium/30 px-3 py-1 rounded-full">
              <Flame className="w-4 h-4 text-gold-premium animate-pulse" />
              <span className="font-sans text-[10px] md:text-xs uppercase tracking-widest font-semibold text-gold-light">
                Klub Korzyści Kuźni Stylu
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
              Podziel się swoją opinią i odbierz <span className="gold-gradient-text">10% rabatu!</span>
            </h2>

            <p className="font-sans text-sm sm:text-base text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
              Zamówiłeś u nas swój łańcuszek? Będzie nam bardzo miło, jeśli podzielisz się swoją opinią. W ramach podziękowania otrzymasz <strong className="text-gold-premium font-medium">10% rabatu na kolejne zamówienie.</strong> Dziękujemy, że jesteś z nami! 🔥🤝
            </p>

            <div className="pt-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-8 py-3.5 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-amber-600 text-black font-sans font-bold text-xs uppercase tracking-widest rounded-none shadow-lg shadow-amber-500/15 transition-all duration-300 hover:scale-105 cursor-pointer"
              >
                Dodaj opinię
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Form / Modal Popup to Add Testimonial */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-lg bg-[#0a0a0a] border border-gold-premium/30 p-6 md:p-8 shadow-2xl z-10 rounded-none overflow-hidden"
            >
              {/* Gold header accent */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-amber-500 via-gold-premium to-yellow-600" />

              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 text-gray-400 hover:text-white p-1"
                aria-label="Zamknij"
              >
                <X className="w-5 h-5" />
              </button>

              {!promoUnlocked ? (
                // Form View
                <form onSubmit={handleSubmitOpinion} className="space-y-6">
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
                      Dodaj swoją opinię
                    </h3>
                    <p className="font-sans text-xs text-gray-400">
                      Zostaw recenzję i zgarnij natychmiastowe 10% rabatu na kolejne zamówienia.
                    </p>
                  </div>

                  {/* Rating Selector */}
                  <div className="space-y-2">
                    <label className="block font-sans text-xs uppercase tracking-wider text-gray-300">
                      Twoja ocena
                    </label>
                    <div className="flex space-x-1.5">
                      {[1, 2, 3, 4, 5].map((starValue) => (
                        <button
                          key={starValue}
                          type="button"
                          onClick={() => setUserRating(starValue)}
                          onMouseEnter={() => setHoverRating(starValue)}
                          onMouseLeave={() => setHoverRating(null)}
                          className="p-0.5 text-gray-600 hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              (hoverRating !== null ? starValue <= hoverRating : starValue <= userRating)
                                ? "fill-gold-premium text-gold-premium"
                                : "text-gray-700"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Textarea for opinion */}
                  <div className="space-y-2">
                    <label htmlFor="opinion-text" className="block font-sans text-xs uppercase tracking-wider text-gray-300">
                      Treść opinii
                    </label>
                    <textarea
                      id="opinion-text"
                      rows={4}
                      required
                      placeholder="Napisz, co sądzisz o naszym łańcuszku, obsłudze i tempie realizacji..."
                      value={opinionText}
                      onChange={(e) => setOpinionText(e.target.value)}
                      className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-gold-premium p-3 font-sans text-sm text-white focus:outline-none placeholder-gray-600 rounded-none transition-colors"
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-amber-600 text-black font-sans font-bold text-xs uppercase tracking-widest rounded-none shadow-lg shadow-amber-500/10 transition-all cursor-pointer"
                  >
                    Wyślij opinię i odbierz rabat
                  </button>
                </form>
              ) : (
                // Success and Promo Code display view
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-gold-premium/10 border border-gold-premium/30 flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8 text-gold-premium" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-bold uppercase tracking-wider text-white">
                      Opinia dodana pomyślnie!
                    </h3>
                    <p className="font-sans text-xs text-gray-400 max-w-xs mx-auto leading-relaxed">
                      Dziękujemy! Twój głos jest dla nas niezwykle ważny. W ramach podziękowania otrzymujesz obiecany kod rabatowy 10%.
                    </p>
                  </div>

                  {/* Promo Code Box */}
                  <div className="bg-black border border-dashed border-gold-premium/40 p-4 max-w-sm mx-auto flex items-center justify-between space-x-4">
                    <div className="text-left">
                      <span className="block font-sans text-[9px] uppercase tracking-wider text-gray-500">
                        Twój kod rabatowy 10%:
                      </span>
                      <span className="font-mono text-base font-bold text-gold-premium tracking-wider">
                        {promoCode}
                      </span>
                    </div>

                    <button
                      onClick={handleCopyCode}
                      className="p-2.5 bg-white/5 hover:bg-gold-premium hover:text-black border border-white/10 hover:border-transparent transition-all rounded-none cursor-pointer flex items-center space-x-1"
                      title="Skopiuj kod"
                    >
                      {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                      <span className="font-sans text-[10px] uppercase tracking-widest font-semibold">
                        {copied ? "Skopiowano" : "Kopiuj"}
                      </span>
                    </button>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={handleCloseModal}
                      className="px-6 py-2.5 border border-white/10 hover:border-white/30 text-xs font-sans uppercase tracking-widest text-gray-400 hover:text-white transition-all rounded-none cursor-pointer"
                    >
                      Zamknij okno
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
