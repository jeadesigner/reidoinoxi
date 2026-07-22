import React, { useState, useEffect } from 'react';
import { Crown, Menu, X, PhoneCall, ChevronRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

interface NavbarProps {
  onOpenBudget: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBudget }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Empresa', href: '#empresa' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Projetos', href: '#projetos' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Dúvidas (FAQ)', href: '#faq' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md py-3.5 shadow-md border-b border-slate-200/80'
            : 'bg-gradient-to-b from-slate-900/80 via-slate-900/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo Left */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-[#0B2A59] to-[#071836] border border-[#F4B400]/40 shadow-md group-hover:border-[#F4B400] transition-all duration-300">
                <Crown className="w-6 h-6 text-[#F4B400] group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="flex flex-col">
                <span className={`font-serif-title text-xl sm:text-2xl font-black tracking-wider flex items-center gap-1.5 transition-colors ${
                  isScrolled ? 'text-[#0B2A59]' : 'text-white'
                }`}>
                  REI DO <span className="gold-gradient-text font-black">INOX</span>
                </span>
                <span className={`text-[10px] tracking-[0.22em] font-bold uppercase -mt-0.5 transition-colors ${
                  isScrolled ? 'text-slate-500' : 'text-slate-300'
                }`}>
                  Engenharia & Arquitetura
                </span>
              </div>
            </a>

            {/* Desktop Navigation Items */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`px-3.5 py-2 text-sm font-semibold transition-colors relative group ${
                    isScrolled ? 'text-slate-700 hover:text-[#0B2A59]' : 'text-slate-100 hover:text-[#F4B400]'
                  }`}
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#F4B400] group-hover:w-3/4 transition-all duration-300 rounded-full" />
                </a>
              ))}
            </nav>

            {/* CTA Right Button */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Ol%C3%A1%21+Vim+pelo+site+e+gostaria+de+solicitar+um+or%C3%A7amento+especial.`}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  isScrolled ? 'text-slate-700 hover:text-[#0B2A59]' : 'text-slate-200 hover:text-white'
                }`}
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#25D366]" />
                <span>{COMPANY_INFO.phone}</span>
              </a>

              <button
                onClick={onOpenBudget}
                className="relative group overflow-hidden rounded-lg px-3.5 py-1.5 gold-button-gradient text-[#0B2A59] font-extrabold text-[11px] uppercase tracking-wider transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span className="relative z-10 flex items-center gap-1">
                  Orçamento WhatsApp
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </button>
            </div>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2.5 rounded-xl border transition-colors focus:outline-none ${
                isScrolled
                  ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                  : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
              }`}
              aria-label="Abrir Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6 text-[#F4B400]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-[#071836]/95 backdrop-blur-2xl flex flex-col pt-28 px-6 pb-8 transition-all animate-in fade-in duration-300">
          <div className="flex flex-col space-y-4 my-auto">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-serif-title font-bold text-slate-100 hover:text-[#F4B400] transition-colors py-2 border-b border-white/5 flex items-center justify-between group"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-5 h-5 text-[#F4B400] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </a>
            ))}
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenBudget();
              }}
              className="w-full py-4 rounded-xl gold-button-gradient text-[#0B2A59] font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl"
            >
              Solicitar Orçamento Dourado
              <ChevronRight className="w-4 h-4" />
            </button>

            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Ol%C3%A1%21+Gostaria+de+falar+no+WhatsApp.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-xl bg-white/10 text-white font-semibold text-sm text-center border border-white/20 hover:bg-white/20 transition-colors"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  );
};
