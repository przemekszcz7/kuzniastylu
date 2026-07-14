import { motion } from "motion/react";
import { HOW_TO_ORDER_STEPS } from "../data";
import { ArrowRight, HelpCircle } from "lucide-react";

export default function HowToOrder() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60 } },
  };

  return (
    <section id="jak-zamowic" className="relative py-24 sm:py-32 bg-[#0a0a0a] overflow-hidden">
      {/* Decorative Golden Line in background */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-premium/10 to-transparent pointer-events-none hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <span className="h-[1px] w-8 bg-gold-premium" />
            <span className="font-sans text-xs uppercase tracking-[0.3em] font-medium text-gold-premium">
              Prosta Ścieżka
            </span>
            <span className="h-[1px] w-8 bg-gold-premium" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase text-white tracking-tight">
            Jak zamówić
          </h2>
          <p className="font-sans text-sm sm:text-base text-gray-400 font-light max-w-2xl mx-auto">
            Twój własny łańcuszek klubowy powstaje w czterech prostych krokach. Przeprowadzimy Cię przez cały proces z najwyższą dbałością o Twoją wizję.
          </p>
        </div>

        {/* Steps Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10"
        >
          {HOW_TO_ORDER_STEPS.map((step, idx) => (
            <motion.div
              key={step.step}
              variants={itemVariants}
              className="glass-panel p-8 rounded-none border border-white/5 hover:border-gold-premium/35 transition-all duration-300 relative group flex flex-col justify-between h-full bg-black/50"
            >
              {/* Connector Arrow on Desktop */}
              {idx < 3 && (
                <div className="absolute top-1/2 -right-6 -translate-y-1/2 z-20 text-gold-premium/20 group-hover:text-gold-premium/60 transition-colors duration-300 hidden lg:block">
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}

              <div className="space-y-6">
                {/* Step Big Number Overlay */}
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-extrabold gold-gradient-text opacity-75 group-hover:opacity-100 transition-opacity">
                    {step.step}
                  </span>
                  <div className="w-6 h-6 border border-white/10 group-hover:border-gold-premium/40 transition-colors rounded-none flex items-center justify-center bg-white/[0.01]">
                    <span className="w-1.5 h-1.5 bg-gold-premium rounded-none" />
                  </div>
                </div>

                {/* Step Title and Content */}
                <div className="space-y-2.5">
                  <h3 className="font-display text-base font-bold uppercase tracking-wider text-white">
                    {step.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Decorative base bar */}
              <div className="mt-8 h-[2px] w-12 bg-white/10 group-hover:bg-gold-premium transition-all duration-300" />
            </motion.div>
          ))}
        </motion.div>

        {/* FAQ helper note */}
        <div className="mt-16 text-center max-w-xl mx-auto flex items-center justify-center space-x-3 bg-white/[0.02] border border-white/5 p-4">
          <HelpCircle className="w-5 h-5 text-gold-premium shrink-0" />
          <p className="font-sans text-xs text-gray-400 text-left leading-relaxed">
            Czas realizacji wynosi zazwyczaj od 7 do 14 dni roboczych, w zależności od złożoności projektu i obłożenia kuźni. Każdy krok konsultujemy na bieżąco.
          </p>
        </div>

      </div>
    </section>
  );
}
