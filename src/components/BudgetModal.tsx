import React, { useState } from 'react';
import { X, Check, MessageSquare, Send, Phone, MapPin, User, Ruler, Sparkles, CheckCheck, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { QuoteFormData } from '../types';

interface BudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BudgetModal: React.FC<BudgetModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    projectType: 'Guarda-Corpo em Vidro + Inox 316',
    finishType: 'escovado',
    approxMeters: 12,
    environment: 'externo',
    hasGlass: true,
    name: '',
    phone: '',
    city: 'São Paulo - SP',
    notes: '',
  });

  const [submitted, setSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const getBaseRatePerMeter = () => {
    let rate = 850;
    if (formData.projectType.includes('Escada')) rate = 2200;
    if (formData.projectType.includes('Fachada')) rate = 1400;

    if (formData.finishType === 'dourado_pvd') rate += 350;
    if (formData.finishType === 'negro_fosco') rate += 250;
    if (formData.environment === 'maritimo_piscina') rate += 180;

    return rate;
  };

  const estimatedMin = Math.round(getBaseRatePerMeter() * formData.approxMeters * 0.9);
  const estimatedMax = Math.round(getBaseRatePerMeter() * formData.approxMeters * 1.15);

  const formatMessageText = () => {
    return `*ORÇAMENTO RÁPIDO VIA WEBSITE*%0A%0A` +
      `👤 *Nome:* ${formData.name || 'Cliente Sem Nome'}%0A` +
      `📍 *Cidade/UF:* ${formData.city}%0A` +
      `📞 *Telefone:* ${formData.phone}%0A` +
      `🏗️ *Projeto:* ${formData.projectType}%0A` +
      `✨ *Acabamento:* ${formData.finishType.toUpperCase()}%0A` +
      `📏 *Metragem:* ${formData.approxMeters}m lineares%0A` +
      `🏡 *Ambiente:* ${formData.environment}%0A` +
      `💬 *Observações:* ${formData.notes || 'Nenhuma'}%0A%0A` +
      `📊 *Estimativa Calculada:* R$ ${estimatedMin.toLocaleString('pt-BR')} - R$ ${estimatedMax.toLocaleString('pt-BR')}`;
  };

  const handleSendWhatsApp = () => {
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${formatMessageText()}`, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white max-w-xl w-full rounded-2xl border border-slate-200 my-auto relative animate-in fade-in zoom-in duration-200 overflow-hidden shadow-2xl">
        
        {/* WhatsApp Official Style Header Bar */}
        <div className="bg-[#075E54] px-4 py-3 sm:px-5 sm:py-3.5 flex items-center justify-between text-white shadow-md">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-[#128C7E] border-2 border-white/40 flex items-center justify-center text-white font-extrabold text-sm shadow">
                RI
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#25D366] border-2 border-[#075E54] rounded-full"></span>
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-bold text-sm sm:text-base leading-tight">
                <span>REI DO INOX • Atendimento Oficial</span>
                <ShieldCheck className="w-4 h-4 text-[#25D366] fill-[#25D366]/20" />
              </div>
              <div className="text-[11px] text-emerald-100/90 font-medium flex items-center gap-1">
                <span className="inline-block w-1.5 h-1.5 bg-[#25D366] rounded-full animate-ping"></span>
                <span>Online agora • Resposta em ~3 min</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-white/90 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* WhatsApp Chat Wall Body */}
        <div className="wa-chat-bg p-4 sm:p-6 max-h-[78vh] overflow-y-auto space-y-4">
          
          {/* Welcome Message from Support */}
          <div className="flex items-start gap-2 max-w-[90%]">
            <div className="bg-white p-3.5 rounded-2xl rounded-tl-none shadow-sm border border-slate-200/80 text-slate-800 text-xs sm:text-sm space-y-2">
              <div className="font-bold text-[#075E54] flex items-center justify-between gap-4">
                <span>Engenheiro Responsável - REI DO INOX</span>
                <span className="text-[10px] font-normal text-slate-400">Agora</span>
              </div>
              <p>
                Olá! 👋 Seja bem-vindo ao nosso canal direto. Preencha os campos abaixo para gerar seu orçamento técnico instantâneo e enviar direto para nossa equipe no WhatsApp:
              </p>
            </div>
          </div>

          {!submitted ? (
            <div className="bg-white/90 backdrop-blur p-4 sm:p-5 rounded-2xl shadow-md border border-slate-200/90 space-y-4">
              
              {/* Form Fields inside interactive WhatsApp Container */}
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Seu Nome
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        placeholder="Ex: Dra. Patricia Lima"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#25D366] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                      WhatsApp / Telefone
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        placeholder="(11) 99999-8888"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#25D366] focus:bg-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Tipo de Estrutura
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#25D366]"
                    >
                      <option value="Guarda-Corpo em Vidro + Inox 316">Guarda-Corpo Vidro + Inox 316</option>
                      <option value="Escada Monumental Helicoidal / Flutuante">Escada Monumental Inox</option>
                      <option value="Corrimão Técnico Anatômico (NBR 9050)">Corrimão NBR 9050</option>
                      <option value="Estrutura de Fachada e Brise de Inox">Fachada & Brise de Inox</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Cidade / UF da Obra
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        placeholder="Ex: São Paulo - SP"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#25D366]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Acabamento do Inox
                    </label>
                    <select
                      value={formData.finishType}
                      onChange={(e) => setFormData({ ...formData, finishType: e.target.value as any })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#25D366]"
                    >
                      <option value="escovado">Escovado Acetinado</option>
                      <option value="polido">Polido Espelhado</option>
                      <option value="negro_fosco">Negro Fosco PVD Titanium</option>
                      <option value="dourado_pvd">Dourado Gold PVD</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Metragem Aproximada: <span className="text-[#075E54] font-bold">{formData.approxMeters}m</span>
                    </label>
                    <input
                      type="range"
                      min="2"
                      max="100"
                      value={formData.approxMeters}
                      onChange={(e) => setFormData({ ...formData, approxMeters: Number(e.target.value) })}
                      className="w-full accent-[#25D366] cursor-pointer mt-1"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Mensagem Adicional / Detalhes da Obra
                  </label>
                  <textarea
                    rows={2}
                    placeholder="E.g.: Possuo projeto arquitetônico em PDF, necessito de visita..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs text-slate-900 focus:outline-none focus:border-[#25D366]"
                  />
                </div>
              </div>

              {/* Live WhatsApp Message Box Preview */}
              <div className="bg-[#DCF8C6] p-3.5 rounded-2xl rounded-tr-none shadow-sm border border-[#c4e8ab] text-slate-800 text-xs space-y-1.5 relative">
                <div className="flex items-center justify-between text-[10px] font-bold text-[#075E54]">
                  <span>Prévia da sua mensagem no WhatsApp:</span>
                  <CheckCheck className="w-3.5 h-3.5 text-[#34B7F1]" />
                </div>
                <div className="font-mono text-[11px] leading-relaxed text-slate-800 bg-white/60 p-2 rounded-lg border border-[#c2e4a6]">
                  *PROJETO:* {formData.projectType}<br/>
                  *SOLICITANTE:* {formData.name || 'Cliente'} ({formData.city})<br/>
                  *METRAGEM:* {formData.approxMeters}m lineares ({formData.finishType})<br/>
                  *ESTIMATIVA:* R$ {estimatedMin.toLocaleString('pt-BR')} ~ R$ {estimatedMax.toLocaleString('pt-BR')}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleSendWhatsApp}
                className="w-full py-3.5 px-6 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-lg transition-all hover:scale-[1.01] active:scale-[0.99]"
              >
                <MessageSquare className="w-5 h-5 fill-white/20" />
                <span>Enviar Orçamento no WhatsApp Agora</span>
                <Send className="w-4 h-4 ml-auto" />
              </button>

            </div>
          ) : (
            <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 text-center space-y-3">
              <div className="w-14 h-14 bg-emerald-100 text-[#25D366] rounded-full flex items-center justify-center mx-auto">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Mensagem Enviada para o WhatsApp!</h3>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">
                Abrimos seu aplicativo do WhatsApp com a mensagem pré-formatada. Caso não tenha aberto automaticamente, clique no botão abaixo:
              </p>
              <button
                onClick={handleSendWhatsApp}
                className="px-6 py-2.5 rounded-xl bg-[#25D366] text-white font-bold text-xs uppercase"
              >
                Reabrir Conversa WhatsApp
              </button>
            </div>
          )}

        </div>

        {/* Modal Bottom Banner */}
        <div className="bg-slate-50 border-t border-slate-200 px-4 py-2.5 text-center text-[11px] text-slate-500 font-medium">
          🔒 Atendimento protegido e direto com engenheiro especialista em Aço Inox.
        </div>

      </div>
    </div>
  );
};

