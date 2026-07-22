import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, TrendingUp, Layers, Building2, Check, ArrowRight, Sparkles, X } from 'lucide-react';
import { SERVICES } from '../data/content';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onOpenBudget: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenBudget }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-[#F4B400]" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6 text-[#F4B400]" />;
      case 'Layers': return <Layers className="w-6 h-6 text-[#F4B400]" />;
      case 'Building2': return <Building2 className="w-6 h-6 text-[#F4B400]" />;
      default: return <ShieldCheck className="w-6 h-6 text-[#F4B400]" />;
    }
  };

  return (
    <section id="servicos" className="py-24 bg-white relative overflow-hidden">
      {/* Background Subtle Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#0B2A59_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-[#B8860B] font-bold text-xs tracking-[0.25em] uppercase mb-3">
            <Sparkles className="w-4 h-4" />
            <span>Soluções Arquitetônicas</span>
          </div>

          <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B2A59] leading-tight mb-4">
            Especialidades com Padrão Internacional
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Projetamos e executamos estruturas sob medida que harmonizam segurança máxima, laudos técnicos e acabamento impecável em aço inox.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-slate-50/90 rounded-2xl p-6 sm:p-8 border border-slate-200 hover:border-amber-400 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Header with Icon & Category */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl bg-[#0B2A59] border border-amber-400/40 flex items-center justify-center group-hover:scale-110 transition-all shadow-md">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="text-xs font-bold tracking-wider uppercase text-[#0B2A59] bg-amber-100 px-3 py-1 rounded-full border border-amber-200">
                    {service.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-serif-title text-2xl font-bold text-[#0B2A59] mb-3 group-hover:text-[#B8860B] transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Key Features List */}
                <ul className="space-y-2.5 mb-8">
                  {service.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700">
                      <div className="w-4 h-4 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 text-[#B8860B]" />
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions Footer */}
              <div className="pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
                <button
                  onClick={() => setSelectedService(service)}
                  className="text-xs font-bold uppercase tracking-wider text-[#0B2A59] hover:text-[#B8860B] transition-colors underline decoration-amber-400 underline-offset-4"
                >
                  Ver Especificação Técnica
                </button>

                <button
                  onClick={onOpenBudget}
                  className="p-3 rounded-xl bg-slate-200 hover:bg-[#F4B400] text-slate-800 hover:text-[#0B2A59] transition-all duration-300 group/btn"
                  title="Solicitar Orçamento"
                >
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Technical Specification Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white max-w-xl w-full rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-[#0B2A59] border border-amber-400">
                {getIcon(selectedService.iconName)}
              </div>
              <div>
                <h3 className="font-serif-title text-xl font-bold text-[#0B2A59]">{selectedService.title}</h3>
                <p className="text-xs font-bold text-[#B8860B]">{selectedService.category}</p>
              </div>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              {selectedService.description}
            </p>

            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B2A59] mb-2">
                Especificação de Materiais & Norma
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed font-mono">
                {selectedService.specifications}
              </p>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedService(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold uppercase hover:bg-slate-200 transition-colors"
              >
                Fechar
              </button>
              <button
                onClick={() => {
                  setSelectedService(null);
                  onOpenBudget();
                }}
                className="px-5 py-2.5 rounded-xl gold-button-gradient text-[#0B2A59] text-xs font-extrabold uppercase tracking-wider"
              >
                Solicitar Orçamento
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
