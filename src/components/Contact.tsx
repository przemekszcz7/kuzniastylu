import React from "react";
import { Mail, Facebook, MapPin, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "../data";

export default function Contact() {
  return (
    <section id="kontakt" className="relative py-24 sm:py-32 bg-[#030303] overflow-hidden">
      {/* Background Ambient Blur */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.04),transparent_60%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Header Block */}
        <div className="space-y-4 max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2">
            <span className="h-[1px] w-8 bg-gold-premium" />
            <span className="font-sans text-xs uppercase tracking-[0.3em] font-medium text-gold-premium">
              Skontaktuj się z nami
            </span>
            <span className="h-[1px] w-8 bg-gold-premium" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-black uppercase text-white tracking-tight leading-none">
            Złóż <span className="gold-gradient-text">Zamówienie</span>
          </h2>
          <p className="font-sans text-sm text-gray-400 leading-relaxed font-light">
            Każdy projekt wyceniamy bezpłatnie i dopasowujemy do Twojego budżetu. Napisz do nas bezpośrednio na Facebooku lub wyślij e-mail — odpowiadamy błyskawicznie!
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Location */}
          <div className="glass-panel p-8 border border-white/5 hover:border-gold-premium/20 transition-all duration-300 bg-black/40 flex flex-col items-center text-center space-y-4">
            <div className="w-12 h-12 border border-gold-premium/20 flex items-center justify-center bg-white/[0.01] text-gold-premium rounded-none">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="font-sans text-[10px] uppercase tracking-widest text-gray-500 font-semibold">Lokalizacja Pracowni</p>
              <p className="text-white font-medium mt-2">{COMPANY_INFO.location}, Polska</p>
            </div>
          </div>

          {/* Email */}
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="glass-panel p-8 border border-white/5 hover:border-gold-premium/30 transition-all duration-300 bg-black/40 flex flex-col items-center text-center space-y-4 group"
          >
            <div className="w-12 h-12 border border-gold-premium/20 flex items-center justify-center bg-white/[0.01] text-gold-premium rounded-none group-hover:bg-gold-premium/5 group-hover:border-gold-premium transition-all">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <p className="font-sans text-[10px] uppercase tracking-widest text-gray-500 font-semibold">Napisz E-mail</p>
              <p className="text-white font-medium mt-2 group-hover:text-gold-premium transition-colors">{COMPANY_INFO.email}</p>
            </div>
          </a>

          {/* Facebook */}
          <a
            href={COMPANY_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel p-8 border border-white/5 hover:border-gold-premium/30 transition-all duration-300 bg-black/40 flex flex-col items-center text-center space-y-4 group"
          >
            <div className="w-12 h-12 border border-gold-premium/20 flex items-center justify-center bg-white/[0.01] text-gold-premium rounded-none group-hover:bg-gold-premium/5 group-hover:border-gold-premium transition-all">
              <Facebook className="w-5 h-5" />
            </div>
            <div>
              <p className="font-sans text-[10px] uppercase tracking-widest text-gray-500 font-semibold">Napisz na Facebooku</p>
              <p className="text-white font-medium mt-2 group-hover:text-gold-premium transition-colors">Klubowa Kuźnia Stylu</p>
            </div>
          </a>
        </div>

        {/* Action Buttons */}
        <div className="max-w-md mx-auto space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <a
              href={COMPANY_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 bg-white/5 hover:bg-white/10 text-white font-sans font-bold text-xs uppercase tracking-widest border border-white/10 hover:border-gold-premium/40 transition-all flex items-center justify-center space-x-2.5 rounded-none"
            >
              <Facebook className="w-4 h-4 text-[#1877F2]" />
              <span>Messenger</span>
            </a>

            <a
              href={`mailto:${COMPANY_INFO.email}?subject=Zapytanie o projekt łańcuszka`}
              className="px-6 py-4 bg-white/5 hover:bg-white/10 text-white font-sans font-bold text-xs uppercase tracking-widest border border-white/10 hover:border-gold-premium/40 transition-all flex items-center justify-center space-x-2.5 rounded-none"
            >
              <Mail className="w-4 h-4 text-gold-premium" />
              <span>Napisz mail</span>
            </a>
          </div>

          <a
            href={COMPANY_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4.5 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-sans font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center space-x-2 rounded-none cursor-pointer shadow-lg shadow-amber-500/10 hover:scale-[1.02] duration-300 block"
          >
            <span>Zamów przez Facebook Messenger</span>
          </a>

          {/* Trust Badge info */}
          <div className="flex items-start justify-center space-x-2 text-left bg-white/[0.01] border border-white/5 p-4 max-w-sm mx-auto">
            <ShieldCheck className="w-4 h-4 text-gold-premium shrink-0 mt-0.5" />
            <p className="font-sans text-[10px] text-gray-400 leading-relaxed">
              Każda wycena projektu jest całkowicie bezpłatna i niezobowiązująca. Odpowiadamy zazwyczaj w ciągu 2 godzin!
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
