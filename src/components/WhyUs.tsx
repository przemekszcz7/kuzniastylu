import { motion } from "motion/react";
import { BENEFITS, Benefit } from "../data";
import { Hammer, Sparkles, Gem, Award, Crown, Truck } from "lucide-react";

export default function WhyUs() {
  // Helper to select correct Lucide Icon
  const renderIcon = (iconName: string) => {
    const props = { className: "w-6 h-6 text-gold-premium transition-transform duration-300 group-hover:scale-110" };
    switch (iconName) {
      case "hammer":
        return <Hammer {...props} />;
      case "sparkles":
        return <Sparkles {...props} />;
      case "gem":
        return <Gem {...props} />;
      case "award":
        return <Award {...props} />;
      case "crown":
        return <Crown {...props} />;
      case "truck":
        return <Truck {...props} />;
      default:
        return <Award {...props} />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 70 } },
  };

  return (
    <section id="dlaczego-warto" className="relative py-24 sm:py-32 bg-[#080808] overflow-hidden">
      {/* Background Gold Ambient Gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold-premium/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Split Section Title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-20">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="h-[1px] w-8 bg-gold-premium" />
              <span className="font-sans text-xs uppercase tracking-[0.3em] font-medium text-gold-premium">
                Dlaczego my
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase text-white tracking-tight leading-none">
              Nasze <span className="gold-gradient-text block">Atuty</span>
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="font-sans text-sm sm:text-base text-gray-400 font-light leading-relaxed">
              Klubowa Kuźnia Stylu to nie jest taśmowa produkcja. To butikowa pracownia z Wrocławia, gdzie tradycyjne kowalstwo łączy się z nowoczesną kulturą streetwear premium. Dbamy o to, by każda sekunda pracy przekładała się na Twoją dumę.
            </p>
          </div>
        </div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {BENEFITS.map((benefit) => (
            <motion.div
              key={benefit.title}
              variants={itemVariants}
              className="group p-8 bg-black/40 border border-white/5 hover:border-gold-premium/20 transition-all duration-300 relative overflow-hidden"
            >
              {/* Corner Design Highlight */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-transparent group-hover:border-gold-premium/30 transition-all duration-300" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-transparent group-hover:border-gold-premium/30 transition-all duration-300" />

              {/* Icon Container */}
              <div className="w-12 h-12 flex items-center justify-center border border-white/10 group-hover:border-gold-premium/50 bg-white/[0.01] mb-6 transition-colors duration-300">
                {renderIcon(benefit.iconName)}
              </div>

              {/* Info */}
              <div className="space-y-3">
                <h3 className="font-display text-base font-bold uppercase tracking-wider text-white group-hover:text-gold-light transition-colors duration-300">
                  {benefit.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
