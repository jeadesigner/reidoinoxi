import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, ArrowRight, MessageSquare, ShieldCheck, Award, Sparkles } from 'lucide-react';
import { COMPANY_INFO, HERO_IMAGE } from '../data/content';

interface HeroBannerProps {
  onOpenBudget: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onOpenBudget }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 15;
    const y = (clientY / innerHeight - 0.5) * 15;
    setMousePos({ x, y });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12 lg:py-0 bg-[#071836]"
    >
      {/* Background Image Container with Slow Cinematic Zoom & Subtle Mouse Parallax */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="relative w-full h-full transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(${mousePos.x * -0.5}px, ${mousePos.y * -0.5}px, 0) scale(1.05)`,
          }}
        >
          <img
            src={HERO_IMAGE}
            alt="Residência de Luxo em Aço Inox e Vidro - REI DO INOX"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center animate-cinematic-zoom filter brightness-[0.88] contrast-[1.08]"
          />
        </div>

        {/* Cinematic Dark Gradient Overlays for Supreme Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#071836] via-[#0B2A59]/70 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071836]/95 via-[#0B2A59]/60 to-transparent max-w-4xl" />
        
        {/* Subtle Ambient Golden Glow Spot */}
        <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-[#F4B400]/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto py-12 md:py-20">
        <div className="max-w-3xl text-center md:text-left mx-auto md:mx-0">
          
          {/* Badge: ★★★★★ Excelência em Aço Inox */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel-gold border border-[#F4B400]/40 shadow-xl mb-6 sm:mb-8"
          >
            <div className="flex items-center gap-1 text-[#F4B400]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#F4B400] text-[#F4B400]" />
              ))}
            </div>
            <span className="text-xs sm:text-sm font-semibold tracking-wide text-amber-200 uppercase">
              {COMPANY_INFO.badge.replace('★★★★★ ', '')}
            </span>
          </motion.div>

          {/* Main Title: Projetos em Aço Inox que Elevam o Padrão da Sua Obra. */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            className="font-serif-title text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.12] tracking-tight mb-6"
          >
            Projetos em <span className="gold-gradient-text font-black relative inline-block">
              Aço Inox
              <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#F4B400] to-transparent rounded-full opacity-80" />
            </span> que Elevam o Padrão da Sua Obra.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="text-base sm:text-lg lg:text-xl text-slate-200 font-normal leading-relaxed max-w-2xl mb-8 sm:mb-10 text-balance"
          >
            {COMPANY_INFO.subtitle}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 sm:gap-5"
          >
            {/* Primary Button: Solicitar Orçamento */}
            <button
              onClick={onOpenBudget}
              className="w-full sm:w-auto relative group overflow-hidden px-8 py-4 sm:py-4.5 rounded-xl gold-button-gradient text-[#0B2A59] font-extrabold text-sm sm:text-base tracking-wider uppercase transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] shadow-2xl"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                <Sparkles className="w-5 h-5 text-[#0B2A59]" />
                Solicitar Orçamento
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              {/* Shimmer Effect */}
              <div className="absolute inset-0 bg-white/30 transform -skew-x-12 -translate-x-full group-hover:animate-shimmer pointer-events-none" />
            </button>

            {/* Secondary Button: Falar no WhatsApp */}
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Ol%C3%A1%21+Vim+pelo+site+REI+DO+INOX+e+gostaria+de+falar+com+um+especialista.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 sm:py-4.5 rounded-xl bg-white/5 hover:bg-white/15 text-white font-semibold text-sm sm:text-base border border-white/30 hover:border-white transition-all duration-300 backdrop-blur-md hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              <MessageSquare className="w-5 h-5 text-[#25D366]" />
              <span>Falar no WhatsApp</span>
            </a>
          </motion.div>

          {/* Trust Highlights Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.65 }}
            className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4 text-slate-300 text-xs sm:text-sm font-medium"
          >
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#F4B400] shrink-0" />
              <span>Inox AISI 316L Cirúrgico</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <Award className="w-4 h-4 text-[#F4B400] shrink-0" />
              <span>Laudo ABNT NBR 14718</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2.5 col-span-2 sm:col-span-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-emerald-300 font-semibold">Atendimento Imediato</span>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Subtle Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 pointer-events-none opacity-70 hover:opacity-100 transition-opacity">
        <span className="text-[10px] uppercase tracking-[0.25em] text-slate-300 font-medium">Explore Projetos</span>
        <div className="w-5 h-9 rounded-full border-2 border-white/30 flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-[#F4B400] rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};
