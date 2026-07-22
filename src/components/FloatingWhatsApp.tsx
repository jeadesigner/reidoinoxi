import React from 'react';
import { MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Ol%C3%A1%21+Gostaria+de+solicitar+um+or%C3%A7amento.`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Atendimento via WhatsApp"
      className="fixed bottom-5 right-5 z-40 w-11 h-11 sm:w-12 sm:h-12 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 group"
    >
      <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 fill-white/20 group-hover:scale-110 transition-transform" />
      <span className="sr-only">Falar no WhatsApp</span>
    </a>
  );
};
