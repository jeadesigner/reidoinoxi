import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, MessageSquare, ShieldCheck, Sparkles, HelpCircle, ChevronRight, FileCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

export const ContactSection: React.FC = () => {
  const quickQuestions = [
    {
      topic: 'Orçamento de Guarda-Corpo & Escadas',
      msg: 'Gostaria de solicitar um orçamento para guarda-corpo ou escada em aço inox para minha obra.',
    },
    {
      topic: 'Análise de Planta & Projeto Arquitetônico',
      msg: 'Tenho uma planta/projeto arquitetônico em PDF e gostaria de enviar para análise da engenharia.',
    },
    {
      topic: 'Agendar Medição Técnica no Local',
      msg: 'Gostaria de agendar uma medição técnica com engenheiro na minha obra.',
    },
    {
      topic: 'Laudos ABNT NBR 14718 e ART',
      msg: 'Preciso de informações sobre laudo de carga estrutural ABNT e ART para aprovação no condomínio.',
    },
  ];

  const handleQuickQuestionClick = (msgText: string) => {
    const encoded = encodeURIComponent(`*SOLICITAÇÃO DE ATENDIMENTO - REI DO INOX*\n\n${msgText}`);
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section id="contato" className="py-24 bg-slate-50 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Contact Information & Location */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 text-[#B8860B] font-bold text-xs tracking-[0.25em] uppercase mb-3 bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200/80">
              <Phone className="w-4 h-4 text-[#B8860B]" />
              <span>Atendimento Exclusivo</span>
            </div>

            <h2 className="font-serif-title text-3xl sm:text-4xl font-bold text-[#0B2A59] leading-tight mb-6">
              Fale Direto com Nosso Corpo Técnico
            </h2>

            <p className="text-slate-600 text-base leading-relaxed mb-8">
              Analisamos seu projeto arquitetônico, enviamos orçamento detalhado e agendamos a medição técnica a laser no local da sua obra.
            </p>

            <div className="space-y-6 mb-8">
              
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-sm">
                  <Phone className="w-5 h-5 text-[#0B2A59]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-slate-500">Telefone & WhatsApp Oficial</h4>
                  <a href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`} className="text-base font-bold text-[#0B2A59] hover:text-[#B8860B] transition-colors">
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-sm">
                  <Mail className="w-5 h-5 text-[#0B2A59]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-slate-500">E-mail Corporativo</h4>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-base font-bold text-[#0B2A59] hover:text-[#B8860B] transition-colors">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5 text-[#0B2A59]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-slate-500">Escritório & Showroom</h4>
                  <p className="text-sm font-semibold text-slate-800">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-sm">
                  <Clock className="w-5 h-5 text-[#0B2A59]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-slate-500">Horário de Atendimento</h4>
                  <p className="text-sm font-semibold text-slate-800">
                    {COMPANY_INFO.workingHours}
                  </p>
                </div>
              </div>

            </div>

            {/* Quick WhatsApp Banner */}
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Ol%C3%A1%21+Gostaria+de+um+atendimento+direto.`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#DCF8C6] rounded-2xl p-5 border border-[#25D366]/40 flex items-center justify-between group hover:border-[#25D366] transition-all shadow-md"
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="w-6 h-6 text-[#075E54]" />
                <div>
                  <div className="text-sm font-bold text-[#075E54]">Atendimento Imediato via WhatsApp</div>
                  <div className="text-xs text-slate-700">Resposta rápida em até 15 minutos</div>
                </div>
              </div>
              <span className="text-xs font-bold text-[#075E54] uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                Iniciar →
              </span>
            </a>

          </motion.div>

          {/* Right Side: Interactive Questions & Direct Consultations */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-xl"
          >
            <div className="flex items-center justify-between gap-4 mb-2">
              <h3 className="font-serif-title text-2xl font-bold text-[#0B2A59]">
                Selecione o Assunto do Seu Projeto
              </h3>
              <span className="text-[10px] font-extrabold uppercase bg-amber-100 text-[#0B2A59] px-2.5 py-1 rounded-md border border-amber-200 shrink-0">
                Sem Formulário • Direto no WhatsApp
              </span>
            </div>

            <p className="text-slate-600 text-sm mb-8">
              Clique em uma das opções abaixo para iniciar a conversa no WhatsApp já com as informações necessárias pré-preenchidas para a engenharia:
            </p>

            <div className="space-y-4 mb-8">
              {quickQuestions.map((qq, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickQuestionClick(qq.msg)}
                  className="w-full p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#25D366] hover:bg-emerald-50/50 transition-all text-left flex items-center justify-between gap-4 group shadow-sm"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 group-hover:border-[#25D366] flex items-center justify-center shrink-0 shadow-sm text-[#0B2A59] group-hover:text-[#25D366] transition-colors">
                      <HelpCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif-title text-sm sm:text-base font-bold text-[#0B2A59] group-hover:text-[#075E54] transition-colors">
                        {qq.topic}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-1">
                        {qq.msg}
                      </p>
                    </div>
                  </div>

                  <div className="p-2 rounded-xl bg-slate-200 group-hover:bg-[#25D366] group-hover:text-white transition-all shrink-0">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </button>
              ))}
            </div>

            {/* Direct Engineering Assurance Banner */}
            <div className="bg-slate-100 rounded-2xl p-5 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <FileCheck className="w-6 h-6 text-[#0B2A59] shrink-0" />
                <div className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-bold text-[#0B2A59]">Análise Técnica sem Compromisso:</span> Envie sua planta em PDF ou fotos da obra e receba orçamento oficial em minutos.
                </div>
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
