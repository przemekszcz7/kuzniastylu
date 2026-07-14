import { motion } from "motion/react";
import { ABOUT_CONTENT, COMPANY_INFO } from "../data";
import { ShieldCheck, MapPin, Sparkles } from "lucide-react";

export default function About() {
  return (
    <section id="o-marce" className="relative py-24 sm:py-32 overflow-hidden bg-[#030303] bg-premium-radial">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Visual Brand Emblem representation */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative order-2 lg:order-1 flex justify-center"
          >
            {/* Ambient Background Glow behind emblem */}
            <div className="absolute w-72 h-72 rounded-full bg-gold-premium/5 blur-3xl -top-10 -left-10" />
            <div className="absolute w-72 h-72 rounded-full bg-amber-500/5 blur-3xl -bottom-10 -right-10" />

            <div className="relative glass-panel p-8 md:p-12 text-center max-w-sm rounded-none border border-gold-premium/20 gold-glow">
              {/* Spinning luxury frame */}
              <div className="absolute inset-0 border border-dashed border-gold-premium/10 animate-[spin_120s_linear_infinite]" />
              
              {/* Brand Logo inside premium frame */}
              <div className="relative w-36 h-36 mx-auto rounded-full p-1 border-2 border-gold-premium/60 mb-6 bg-black">
                <img
                  src={COMPANY_INFO.logoUrl}
                  alt="Klubowa Kuźnia Stylu"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              <h3 className="font-display text-lg tracking-[0.2em] uppercase font-bold text-white mb-2">
                Kuźnia Wrocław
              </h3>
              <p className="font-sans text-xs text-gold-premium/80 tracking-wider uppercase mb-6 flex items-center justify-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold-premium shrink-0" />
                <span>Wrocław, Dolny Śląsk</span>
              </p>

              <div className="h-[1px] w-1/2 mx-auto bg-gradient-to-r from-transparent via-gold-premium/40 to-transparent mb-6" />

              <p className="font-sans text-xs text-gray-400 leading-relaxed italic">
                &quot;Każdy łańcuch to ręcznie kuta obietnica wytrwałości i niepowtarzalnego stylu, zrodzona w sercu Wrocławia.&quot;
              </p>
            </div>
          </motion.div>

          {/* Right Column: Editorial Text */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <div className="flex items-center space-x-2">
                <span className="h-[1px] w-12 bg-gold-premium" />
                <span className="font-sans text-xs uppercase tracking-[0.3em] font-medium text-gold-premium">
                  Nasza Filozofia
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase text-white tracking-tight">
                {ABOUT_CONTENT.title}
              </h2>
            </motion.div>

            {/* Split Description Text blocks with typography variety */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 text-gray-300 font-sans text-base sm:text-lg leading-relaxed font-light"
            >
              <p className="font-normal text-white border-l-2 border-gold-premium pl-4 italic">
                {ABOUT_CONTENT.paragraphs[0]}
              </p>
              
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                {ABOUT_CONTENT.paragraphs[1]}
              </p>

              {/* Streetwear Highlight section */}
              <div className="bg-white/[0.02] border-l border-white/10 p-6 space-y-3 mt-8">
                <div className="flex items-center space-x-2 text-gold-premium">
                  <Sparkles className="w-5 h-5 shrink-0" />
                  <span className="font-sans text-xs uppercase font-bold tracking-widest">Więcej niż biżuteria</span>
                </div>
                <p className="text-sm font-sans font-medium text-gray-200">
                  {ABOUT_CONTENT.paragraphs[2]}
                </p>
                <p className="text-base font-display font-semibold gold-gradient-text uppercase tracking-wider">
                  {ABOUT_CONTENT.paragraphs[3]}
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
