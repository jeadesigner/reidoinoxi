import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Award, Wrench, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, STAIRCASE_IMAGE } from '../data/content';

export const CompanySection: React.FC = () => {
  return (
    <section id="empresa" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Subtle Geometric Accent */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-amber-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with Frame & Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 group">
              <img
                src={STAIRCASE_IMAGE}
                alt="Engenharia de Aço Inox de Alto Padrão - REI DO INOX"
                referrerPolicy="no-referrer"
                className="w-full h-[480px] sm:h-[540px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
            </div>

            {/* Experience Floating Badge */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-white rounded-2xl p-6 border border-amber-300 shadow-2xl max-w-xs">
              <div className="font-serif-title text-4xl font-extrabold gold-gradient-text mb-1">18+ Anos</div>
              <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Referência Nacional em Projetos Especiais em Aço Inox
              </p>
            </div>
          </motion.div>

          {/* Right Column: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-2 text-[#B8860B] font-bold text-xs tracking-[0.2em] uppercase mb-3">
              <Award className="w-4 h-4" />
              <span>Sobre a REI DO INOX</span>
            </div>

            <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B2A59] leading-tight mb-6">
              Engenharia e Sofisticação que Perduram por Gerações.
            </h2>

            <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-6 font-normal">
              A <strong className="text-[#0B2A59] font-bold">REI DO INOX</strong> nasceu para atender aos projetos arquitetônicos mais exigentes do mercado. Unimos a rigidez da engenharia estrutural com a sensibilidade estética da arquitetura contemporânea.
            </p>

            <p className="text-slate-600 text-base leading-relaxed mb-8">
              Utilizamos exclusivamente liga de aço inoxidável cirúrgico AISI 304 e AISI 316, submetidos a processos de usinagem computadorizada CNC, soldagem TIG de alta fusão e polimentos de padrão internacional.
            </p>

            {/* Key Differentiators */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                { title: 'Inox AISI 316L Especial', desc: 'Resistência superior à oxidação e maresia' },
                { title: 'Conformidade ABNT', desc: 'Projetos 100% adequados à NBR 14718 e NBR 9050' },
                { title: 'Equipe Própria Certificada', desc: 'Instaladores e soldadores qualificados' },
                { title: 'Garantia de 15 Anos', desc: 'Compromisso com a durabilidade da estrutura' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-sm hover:border-amber-400 transition-colors">
                  <CheckCircle2 className="w-5 h-5 text-[#B8860B] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Numbers Banner */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-200">
              {COMPANY_INFO.stats.map((stat, idx) => (
                <div key={idx} className="text-center sm:text-left">
                  <div className="font-serif-title text-2xl sm:text-3xl font-extrabold text-[#0B2A59]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mt-1 font-semibold">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
