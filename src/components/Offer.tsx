import { motion } from "motion/react";
import { OFFER_CARDS } from "../data";
import { CheckCircle2, Award, Zap } from "lucide-react";

export default function Offer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60 } },
  };

  return (
    <section id="oferta" className="relative py-24 sm:py-32 bg-[#0a0a0a] overflow-hidden">
      {/* Background Decorative Accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-gold-premium/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <span className="h-[1px] w-8 bg-gold-premium" />
            <span className="font-sans text-xs uppercase tracking-[0.3em] font-medium text-gold-premium">
              Rzemieślnicza Precyzja
            </span>
            <span className="h-[1px] w-8 bg-gold-premium" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase text-white tracking-tight">
            Kolekcje i Oferta
          </h2>
          <p className="font-sans text-sm sm:text-base text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
            Każdy projekt traktujemy jak dzieło sztuki. Odkryj opcje wykończeń oraz możliwości kucia, które uczynią Twój łańcuszek wyjątkowym.
          </p>
        </div>

        {/* Offer Cards Grid with Staggered Entrance */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {OFFER_CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              variants={cardVariants}
              className="glass-panel glass-panel-hover p-8 rounded-none flex flex-col justify-between relative group overflow-hidden"
            >
              {/* Gold gradient top-border highlights on hover */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold-premium/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              
              {/* Badge for highlight cards */}
              {card.badge && (
                <div className="absolute top-4 right-4 flex items-center space-x-1.5 bg-gold-premium/10 border border-gold-premium/40 px-2.5 py-0.5 rounded-full">
                  <Zap className="w-2.5 h-2.5 text-gold-premium" />
                  <span className="font-sans text-[9px] uppercase tracking-wider font-semibold text-gold-light">
                    {card.badge}
                  </span>
                </div>
              )}

              <div className="space-y-6">
                {/* Visual Icon indicator */}
                <div className="w-12 h-12 rounded-none border border-gold-premium/20 flex items-center justify-center bg-black/40 group-hover:border-gold-premium/60 transition-colors duration-300">
                  <Award className="w-5 h-5 text-gold-premium" />
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white group-hover:text-gold-light transition-colors duration-300">
                    {card.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                    {card.description}
                  </p>
                </div>
              </div>

              {/* Feature bullets list */}
              <ul className="mt-8 pt-6 border-t border-white/5 space-y-2.5">
                {card.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start space-x-2.5 text-xs font-sans text-gray-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold-premium shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Call to action bottom bar */}
        <div className="mt-16 text-center">
          <p className="font-sans text-xs sm:text-sm text-gray-400">
            Masz pomysł na inny wzór? Skonsultuj go bezpłatnie.{" "}
            <a href="#kontakt" className="text-gold-premium hover:text-gold-light hover:underline font-medium transition-colors duration-200 uppercase tracking-wider ml-1.5 inline-flex items-center space-x-1">
              <span>Napisz do nas</span>
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
