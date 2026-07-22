import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, Award } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      
      {/* Background Subtle Accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-[#B8860B] font-bold text-xs tracking-[0.25em] uppercase mb-3">
            <Award className="w-4 h-4" />
            <span>Reconhecimento & Avaliações</span>
          </div>

          <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B2A59] leading-tight mb-4">
            A Escolha Preferida dos Grandes Arquitetos
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Confira o depoimento de profissionais e clientes que confiaram seus projetos mais importantes à REI DO INOX.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-slate-50/90 rounded-2xl p-8 border border-slate-200 shadow-md relative flex flex-col justify-between hover:border-amber-400 hover:shadow-xl transition-all"
            >
              <div>
                <Quote className="w-10 h-10 text-amber-300 mb-4" />

                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-[#F4B400] mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#F4B400] text-[#F4B400]" />
                  ))}
                </div>

                <p className="text-slate-700 text-sm leading-relaxed mb-6 italic">
                  "{t.text}"
                </p>
              </div>

              {/* Author Profile */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                <img
                  src={t.avatar}
                  alt={t.name}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover border-2 border-amber-400"
                />
                <div>
                  <h4 className="text-sm font-bold text-[#0B2A59]">{t.name}</h4>
                  <p className="text-xs font-semibold text-slate-500">{t.role} • {t.companyOrProject}</p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
