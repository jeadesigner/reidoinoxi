import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, ZoomIn, X, Sparkles, Check, MessageSquare, ChevronRight, Layers, ShieldCheck, Cpu } from 'lucide-react';
import { GALLERY_ITEMS, COMPANY_INFO } from '../data/content';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);

  const categories = ['Todas', 'Acabamentos', 'Soldas & Encaixes', 'Vidro & Pinças', 'Iluminação & Perfis'];

  const filteredItems = selectedCategory === 'Todas'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  const handleInquireDetail = (item: GalleryItem) => {
    const text = `*DÚVIDA TÉCNICA - GALERIA DE DETALHES INOX*%0A%0A` +
      `Gostaria de mais informações sobre o detalhe:* ${item.title}%0A` +
      `*Categoria:* ${item.category}%0A` +
      `*Especificação:* ${item.inoxType}`;

    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <section id="galeria" className="py-24 bg-slate-50 relative overflow-hidden border-t border-slate-200/80">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#0B2A59_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-[#B8860B] font-bold text-xs tracking-[0.25em] uppercase mb-3 bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200/80">
            <Camera className="w-4 h-4 text-[#B8860B]" />
            <span>Galeria de Detalhes & Usinagem</span>
          </div>

          <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B2A59] leading-tight mb-4">
            A Arte da Precisão no Aço Inox
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Explore de perto o padrão de soldagem, escovamento, polimento cirúrgico e encaixes estruturais de nossos projetos. Clique em qualquer foto para ampliar com a lupa técnica.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300 ${
                selectedCategory === cat
                  ? 'gold-button-gradient text-[#0B2A59] shadow-md scale-105'
                  : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200/80 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Photo Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setActiveLightboxItem(item)}
                className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-amber-400 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Photo Thumbnail Container */}
                  <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Dark gradient overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                    {/* Tag badge top left */}
                    <div className="absolute top-3.5 left-3.5 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-slate-200 text-[10px] font-extrabold text-[#0B2A59] uppercase tracking-wider shadow">
                      {item.tag}
                    </div>

                    {/* Zoom Icon Button top right */}
                    <div className="absolute top-3.5 right-3.5 p-2.5 rounded-xl bg-slate-900/60 group-hover:bg-[#F4B400] text-white group-hover:text-[#0B2A59] backdrop-blur-md transition-colors shadow-md">
                      <ZoomIn className="w-4 h-4" />
                    </div>

                    {/* Quick Specs Bottom Overlay */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                      <div className="text-[11px] font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                        <Cpu className="w-3.5 h-3.5" />
                        <span>{item.inoxType}</span>
                      </div>
                      <h3 className="font-serif-title text-base sm:text-lg font-bold text-white group-hover:text-amber-200 transition-colors leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Summary Footer */}
                  <div className="p-4 sm:p-5 bg-white border-t border-slate-100">
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-4 pt-0">
                  <div className="w-full py-2 px-3 rounded-lg bg-slate-100 group-hover:bg-amber-100/60 text-[#0B2A59] font-bold text-[11px] uppercase tracking-wider flex items-center justify-between transition-colors">
                    <span>Ver Ampliação Técnica</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Interactive Lightbox Modal */}
        <AnimatePresence>
          {activeLightboxItem && (
            <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white max-w-4xl w-full rounded-2xl overflow-hidden border border-slate-200 shadow-2xl relative my-auto max-h-[92vh] flex flex-col md:flex-row"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveLightboxItem(null)}
                  className="absolute top-3.5 right-3.5 z-30 p-2.5 rounded-full bg-slate-900/80 hover:bg-[#F4B400] text-white hover:text-[#0B2A59] transition-colors shadow-lg"
                  title="Fechar (Esc)"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Lightbox Image Container */}
                <div className="md:w-7/12 bg-slate-900 relative min-h-[280px] sm:min-h-[360px] md:min-h-[480px] flex items-center justify-center overflow-hidden">
                  <img
                    src={activeLightboxItem.image}
                    alt={activeLightboxItem.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20 text-xs text-amber-300 font-bold flex items-center gap-1.5">
                    <ZoomIn className="w-4 h-4 text-[#F4B400]" />
                    <span>Ampliação de Detalhe Técnico</span>
                  </div>
                </div>

                {/* Lightbox Details Column */}
                <div className="md:w-5/12 p-6 sm:p-8 flex flex-col justify-between bg-white overflow-y-auto">
                  <div>
                    {/* Category & Tag */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider bg-amber-100 text-[#0B2A59] px-2.5 py-1 rounded-md border border-amber-200">
                        {activeLightboxItem.category}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">
                        {activeLightboxItem.tag}
                      </span>
                    </div>

                    <h3 className="font-serif-title text-xl sm:text-2xl font-bold text-[#0B2A59] mb-3 leading-snug">
                      {activeLightboxItem.title}
                    </h3>

                    {/* Material Spec */}
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 mb-4">
                      <div className="text-[11px] font-extrabold uppercase text-[#0B2A59] mb-1 flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#B8860B]" />
                        <span>Especificação de Liga</span>
                      </div>
                      <p className="text-xs font-semibold text-slate-800">
                        {activeLightboxItem.inoxType}
                      </p>
                    </div>

                    {/* Zoom Detail highlight */}
                    <div className="mb-4">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        Análise de Lupa Técnica:
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed bg-amber-50/60 border-l-2 border-amber-400 p-3 rounded-r-xl italic">
                        "{activeLightboxItem.zoomDetail}"
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                      {activeLightboxItem.description}
                    </p>
                  </div>

                  {/* Modal Action CTA */}
                  <div className="pt-4 border-t border-slate-200 space-y-2.5">
                    <button
                      onClick={() => handleInquireDetail(activeLightboxItem)}
                      className="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all hover:scale-[1.01]"
                    >
                      <MessageSquare className="w-4 h-4 fill-white/20" />
                      <span>Consultar Este Acabamento no WhatsApp</span>
                    </button>

                    <button
                      onClick={() => setActiveLightboxItem(null)}
                      className="w-full py-2.5 px-4 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs uppercase hover:bg-slate-200 transition-colors"
                    >
                      Voltar à Galeria
                    </button>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
