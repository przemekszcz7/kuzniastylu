import React from "react";
import { COMPANY_INFO } from "../data";
import { ArrowUp, Facebook, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const scrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer id="footer" className="relative bg-black pt-16 pb-12 border-t border-gold-premium/15 overflow-hidden">
      {/* Absolute Bottom Decorative Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-20 bg-gold-premium/10 blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start pb-12 border-b border-white/5">
          
          {/* Brand Presentation Column (6 cols) */}
          <div className="md:col-span-6 space-y-6 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-4 justify-center md:justify-start">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-gold-premium/50 p-0.5 bg-black">
                <img
                  src={COMPANY_INFO.logoUrl}
                  alt={COMPANY_INFO.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div className="text-center md:text-left">
                <h3 className="font-display text-lg font-bold uppercase tracking-widest text-white leading-none">
                  {COMPANY_INFO.name}
                </h3>
                <span className="font-sans text-[10px] text-gold-premium/80 tracking-widest uppercase mt-1 block">
                  Kreatorzy Tożsamości &bull; Wrocław
                </span>
              </div>
            </div>

            <p className="font-sans text-xs sm:text-sm text-gray-400 font-light italic max-w-md mx-auto md:mx-0 leading-relaxed">
              &quot;{COMPANY_INFO.slogan}&quot;
            </p>
          </div>

          {/* Location & Quick Contact Column (3 cols) */}
          <div className="md:col-span-3 space-y-4 text-center md:text-left">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-white">
              Pracownia
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-gray-400">
              <li className="flex items-center justify-center md:justify-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-gold-premium shrink-0" />
                <span>{COMPANY_INFO.location}, Polska</span>
              </li>
              <li className="flex items-center justify-center md:justify-start space-x-2">
                <Mail className="w-3.5 h-3.5 text-gold-premium shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-gold-premium transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Socials Column (3 cols) */}
          <div className="md:col-span-3 space-y-4 text-center md:text-left">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-white">
              Społeczność
            </h4>
            <div className="flex justify-center md:justify-start space-x-3">
              <a
                href={COMPANY_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Odwiedź Facebook"
                className="w-9 h-9 border border-white/10 hover:border-gold-premium/40 bg-white/[0.01] hover:bg-white/5 transition-all flex items-center justify-center text-gray-400 hover:text-white"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                title="Napisz e-mail"
                className="w-9 h-9 border border-white/10 hover:border-gold-premium/40 bg-white/[0.01] hover:bg-white/5 transition-all flex items-center justify-center text-gray-400 hover:text-white"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
            <p className="font-sans text-[10px] text-gray-500 leading-none">
              Śledź nasze najnowsze realizacje kute każdego tygodnia.
            </p>
          </div>

        </div>

        {/* Bottom copyright and up-scroller row */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4">
          <p className="font-sans text-[10px] text-gray-500 text-center sm:text-left">
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. Wszystkie prawa zastrzeżone. Rzemiosło Premium z Wrocławia.
          </p>

          <button
            onClick={scrollToTop}
            className="group px-4 py-2 bg-white/5 hover:bg-gold-premium text-gray-400 hover:text-black border border-white/10 hover:border-transparent transition-all duration-300 flex items-center space-x-2 text-[10px] font-sans font-bold uppercase tracking-widest rounded-none cursor-pointer"
            title="Przewiń do góry"
          >
            <span>Do góry</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
