import React from 'react';
import { Crown, ArrowUp, PhoneCall, Mail, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#030C1E] text-slate-400 text-xs border-t border-white/10 pt-16 pb-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#home" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0B2A59] to-[#071836] border border-[#F4B400]/40 flex items-center justify-center">
                <Crown className="w-5 h-5 text-[#F4B400]" />
              </div>
              <span className="font-serif-title text-xl font-black text-white tracking-wider">
                REI DO <span className="gold-gradient-text">INOX</span>
              </span>
            </a>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Liderança e tradição na criação de estruturas em aço inox de altíssimo padrão, guarda-corpos, corrimãos e escadas monumentais para arquitetura de luxo.
            </p>

            <div className="text-amber-300 font-semibold text-xs">
              CNPJ: 18.940.230/0001-88 • Inscrição Estadual Ativa
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-white font-serif-title font-bold text-sm uppercase tracking-wider mb-4">Navegação</h4>
            <ul className="space-y-2.5">
              <li><a href="#home" className="hover:text-[#F4B400] transition-colors">Home</a></li>
              <li><a href="#empresa" className="hover:text-[#F4B400] transition-colors">A Empresa</a></li>
              <li><a href="#servicos" className="hover:text-[#F4B400] transition-colors">Serviços & Soluções</a></li>
              <li><a href="#projetos" className="hover:text-[#F4B400] transition-colors">Projetos Executados</a></li>
              <li><a href="#galeria" className="hover:text-[#F4B400] transition-colors">Galeria de Fotos</a></li>
              <li><a href="#contato" className="hover:text-[#F4B400] transition-colors">Contato</a></li>
            </ul>
          </div>

          {/* Services Quick Links */}
          <div>
            <h4 className="text-white font-serif-title font-bold text-sm uppercase tracking-wider mb-4">Especialidades</h4>
            <ul className="space-y-2.5">
              <li><a href="#servicos" className="hover:text-[#F4B400] transition-colors">Guarda-Corpos de Vidro</a></li>
              <li><a href="#servicos" className="hover:text-[#F4B400] transition-colors">Corrimãos em Inox 316</a></li>
              <li><a href="#servicos" className="hover:text-[#F4B400] transition-colors">Escadas Helicoidais</a></li>
              <li><a href="#servicos" className="hover:text-[#F4B400] transition-colors">Brises e Fachadas</a></li>
              <li><a href="#servicos" className="hover:text-[#F4B400] transition-colors">Projetos para Maresia</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-serif-title font-bold text-sm uppercase tracking-wider mb-4">Atendimento</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-[#F4B400] shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#F4B400] shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#F4B400] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400">
          <div className="flex flex-wrap items-center gap-2 text-center sm:text-left">
            <span>© {new Date().getFullYear()} REI DO INOX. Todos os direitos reservados.</span>
            <span className="hidden sm:inline text-slate-600">•</span>
            <span>
              Criado por{' '}
              <a
                href="https://leondesigner.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F4B400] font-bold hover:underline transition-all hover:text-amber-300"
              >
                Leon Designer
              </a>
            </span>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-[#F4B400] text-slate-300 hover:text-[#0B2A59] transition-all flex items-center gap-2 border border-white/10"
            title="Voltar ao Topo"
          >
            <span className="font-bold text-[10px] uppercase tracking-wider">Topo</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
