import React, { useState, useEffect } from "react";
import { Menu, X, Facebook, Mail, MapPin } from "lucide-react";
import { COMPANY_INFO } from "../data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "O marce", href: "#o-marce" },
    { name: "Oferta", href: "#oferta" },
    { name: "Galeria", href: "#galeria" },
    { name: "Dlaczego my", href: "#dlaczego-warto" },
    { name: "Opinie", href: "#opinie" },
    { name: "Klub Korzyści", href: "#program-lojalnosciowy" },
    { name: "Jak zamówić", href: "#jak-zamowic" },
    { name: "Kontakt", href: "#kontakt" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/85 backdrop-blur-md border-b border-gold-premium/15 py-4 shadow-lg shadow-black/50"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand Name */}
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, "#")}
            className="flex items-center space-x-3 group"
          >
            <div className="relative w-10 h-10 overflow-hidden rounded-full border border-gold-premium/40 group-hover:border-gold-premium transition-all duration-300">
              <img
                src={COMPANY_INFO.logoUrl}
                alt="Klubowa Kuźnia Stylu"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-sm md:text-base font-semibold tracking-widest text-white group-hover:text-gold-premium transition-colors duration-300 uppercase">
                {COMPANY_INFO.name}
              </span>
              <span className="font-sans text-[10px] text-gold-premium/70 tracking-widest uppercase -mt-0.5">
                Kreatorzy Tożsamości
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-xs uppercase tracking-wider text-gray-300 hover:text-gold-premium transition-colors duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gold-premium after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Quick Contact Icons */}
            <div className="flex items-center space-x-3 border-l border-white/10 pl-6">
              <a
                href={COMPANY_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook Profile"
                className="text-gray-400 hover:text-gold-premium transition-colors duration-300 p-1.5 hover:bg-white/5 rounded-full"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                title="Send Email"
                className="text-gray-400 hover:text-gold-premium transition-colors duration-300 p-1.5 hover:bg-white/5 rounded-full"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Mobile hamburger button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-gold-premium transition-colors focus:outline-none p-1.5"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Backdrop Overlay */}
      <div
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-y-0 right-0 w-full max-w-xs bg-[#0c0c0c] border-l border-gold-premium/20 shadow-2xl z-50 transform transition-transform duration-500 ease-out lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full justify-between p-6 pt-24">
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 text-gray-300 hover:text-gold-premium transition-colors p-1"
            aria-label="Close Menu"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Links list */}
          <div className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-sm uppercase tracking-widest text-gray-300 hover:text-gold-premium transition-colors duration-300 py-1 border-b border-white/5"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Footer Info */}
          <div className="border-t border-white/10 pt-6 space-y-4">
            <div className="flex items-center space-x-3 text-xs text-gray-400">
              <MapPin className="w-4 h-4 text-gold-premium/80 shrink-0" />
              <span>{COMPANY_INFO.location}, Polska</span>
            </div>
            <div className="flex items-center space-x-3 text-xs text-gray-400">
              <Mail className="w-4 h-4 text-gold-premium/80 shrink-0" />
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-gold-premium transition-colors">
                {COMPANY_INFO.email}
              </a>
            </div>
            <div className="flex space-x-4 pt-2">
              <a
                href={COMPANY_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gold-premium transition-colors flex items-center space-x-2 text-xs"
              >
                <Facebook className="w-4 h-4" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
