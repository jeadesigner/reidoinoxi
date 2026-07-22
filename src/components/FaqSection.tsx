import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Search, MessageSquare, ShieldCheck, Sparkles, PhoneCall } from 'lucide-react';
import { FAQ_ITEMS, COMPANY_INFO } from '../data/content';
import { FaqItem } from '../types';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq1');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');

  const categories = ['Todas', 'Materiais & Normas', 'Orçamento & Prazos', 'Instalação & Garantia'];

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'Todas' || item.category === selectedCategory;
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAskOnWhatsApp = () => {
    const text = `*DÚVIDA TÉCNICA - REI DO INOX*%0A%0A` +
      `Gostaria de tirar uma dúvida sobre meu projeto que não encontrei na seção de perguntas:`;

    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden border-t border-slate-200">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-[#B8860B] font-bold text-xs tracking-[0.25em] uppercase mb-3 bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200/80">
            <HelpCircle className="w-4 h-4 text-[#B8860B]" />
            <span>Perguntas Frequentes & Dúvidas Técnicas</span>
          </div>

          <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B2A59] leading-tight mb-4">
            Respostas Diretas do Nosso Corpo Técnico
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Tire suas dúvidas sobre especificações de aço inox, normas ABNT NBR 14718/9050, garantias, prazos e orçamento direto.
          </p>
        </div>

        {/* Search Bar & Categories */}
        <div className="mb-10 space-y-4">
          <div className="relative max-w-2xl mx-auto">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Pesquisar dúvida (ex: ABNT, 316L, prazo, garantia, orçamento)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0B2A59] focus:bg-white shadow-sm transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-3.5 text-xs text-slate-400 hover:text-slate-700 font-bold"
              >
                Limpar
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-[#0B2A59] text-white shadow'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 mb-12">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;

              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl transition-all duration-300 overflow-hidden border ${
                    isOpen
                      ? 'bg-slate-50 border-[#0B2A59]/40 shadow-md'
                      : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-sm'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-amber-100 text-[#0B2A59] font-bold text-xs flex items-center justify-center shrink-0">
                        ?
                      </span>
                      <div>
                        <span className="text-[10px] font-extrabold text-[#B8860B] uppercase tracking-wider block mb-0.5">
                          {faq.category}
                        </span>
                        <h3 className="font-serif-title text-base sm:text-lg font-bold text-[#0B2A59]">
                          {faq.question}
                        </h3>
                      </div>
                    </div>

                    <div className={`p-2 rounded-xl bg-slate-100 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 bg-[#0B2A59] text-white' : 'text-slate-600'}`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-0 text-slate-700 text-sm leading-relaxed border-t border-slate-200/60 mt-1">
                          <p className="pt-4">{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          ) : (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-center space-y-2">
              <p className="text-slate-600 font-semibold text-sm">Nenhuma pergunta encontrada para sua busca.</p>
              <p className="text-xs text-slate-400">Tente buscar por termos mais genéricos ou fale com um engenheiro abaixo.</p>
            </div>
          )}
        </div>

        {/* WhatsApp Consultation Banner for Unanswered Questions */}
        <div className="bg-gradient-to-br from-[#0B2A59] to-[#071836] rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
          <div className="space-y-1.5 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Suporte Técnico Personalizado</span>
            </div>
            <h3 className="font-serif-title text-xl sm:text-2xl font-bold text-white">
              Sua dúvida não está listada aqui?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-lg">
              Converse diretamente com nosso engenheiro responsável no WhatsApp e receba suporte técnico sobre o projeto da sua obra.
            </p>
          </div>

          <button
            onClick={handleAskOnWhatsApp}
            className="px-4 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-[11px] uppercase tracking-wider flex items-center gap-2 shadow-md shrink-0 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-white/20" />
            <span>Pergunta no WhatsApp</span>
          </button>
        </div>

      </div>
    </section>
  );
};
