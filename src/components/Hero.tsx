import { motion } from "motion/react";
import { HERO_CONTENT, COMPANY_INFO } from "../data";
import { ArrowRight, MessageSquare, ShieldCheck } from "lucide-react";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const targetElement = document.querySelector(id);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="hero" className="relative h-screen min-h-[600px] w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Ken Burns Zoom Effect and Overlay */}
      <div className="absolute inset-0 z-0 select-none">
        <div 
          className="w-full h-full bg-cover bg-center opacity-45 scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
          style={{ backgroundImage: `url(${HERO_CONTENT.bgImage})` }}
        />
        {/* Deep luxurious radial and linear gradients to frame content */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#000_100%)]" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Subtle Luxury Pre-header Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 flex items-center space-x-2 bg-gold-premium/10 border border-gold-premium/30 px-3.5 py-1.5 rounded-full backdrop-blur-md"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-gold-premium" />
          <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.2em] font-semibold text-gold-light">
            Ekskluzywne Rzemiosło Jubilerskie
          </span>
        </motion.div>

        {/* Majestic Header */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none text-white uppercase"
        >
          Symbol <span className="gold-gradient-text block sm:inline">Przynależności.</span> <br className="hidden sm:block" />
          Siły. Stylu.
        </motion.h1>

        {/* Elegant Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-6 font-sans text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed font-light tracking-wide"
        >
          {HERO_CONTENT.subtitle}
        </motion.p>

        {/* Additional Punchy Streetwear Quote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-4 font-sans text-xs sm:text-sm font-medium tracking-wider text-amber-400 uppercase flex items-center space-x-2"
        >
          <span>{HERO_CONTENT.additional}</span>
        </motion.p>

        {/* Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4"
        >
          <button
            onClick={() => scrollToSection("#kalkulator")}
            className="group relative px-8 py-4 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-sans font-bold text-sm uppercase tracking-widest rounded-none transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_35px_rgba(212,175,55,0.65)] transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Zaprojektuj łańcuszek</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <button
            onClick={() => scrollToSection("#kontakt")}
            className="group px-8 py-4 bg-transparent hover:bg-white/5 text-white font-sans font-semibold text-sm uppercase tracking-widest border border-white/20 hover:border-gold-premium transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-gold-premium" />
            <span>Skontaktuj się</span>
          </button>
        </motion.div>
      </div>

      {/* Floating Ambient Light Accents */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center animate-bounce opacity-60">
        <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-gray-500 mb-2">Przewiń w dół</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-gold-premium to-transparent" />
      </div>
    </section>
  );
}
