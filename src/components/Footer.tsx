import React from 'react';
import { Facebook, Twitter, Youtube, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1a1a1a] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <span className="font-display text-2xl font-bold tracking-widest uppercase text-white">Maria Alice</span>
            <p className="text-xs text-white/40 leading-relaxed max-w-xs">
              Confeitaria artística e artesanal, transformando seus momentos especiais em memórias inesquecíveis.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand hover:text-black transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand hover:text-black transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand hover:text-black transition-all">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="font-bold text-sm mb-6 text-white uppercase tracking-wider">Ajuda & Informações</h4>
            <ul className="space-y-3 text-xs text-white/50">
              <li><a href="#" className="hover:text-brand transition-colors">Centro de Ajuda</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Acompanhar Pedido</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Entregas & Devoluções</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Guia de Sabores</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="font-bold text-sm mb-6 text-white uppercase tracking-wider">Sobre a Maria Alice</h4>
            <ul className="space-y-3 text-xs text-white/50">
              <li><a href="#" className="hover:text-brand transition-colors">Nossa História</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Carreiras</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Sustentabilidade</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Parcerias</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="font-bold text-sm mb-6 text-white uppercase tracking-wider">Newsletter</h4>
            <p className="text-[10px] text-white/30 mb-4">Inscreva-se para receber novidades e ofertas exclusivas.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Seu e-mail" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-xs flex-1 focus:outline-none focus:border-brand text-white"
              />
              <button className="bg-brand text-black px-4 py-2 rounded-lg text-xs font-bold hover:bg-white transition-colors">OK</button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/30">
          <p>Copyright © 2024 Maria Alice. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacidade & Cookies</a>
            <a href="#" className="hover:text-white">Termos & Condições</a>
            <a href="#" className="hover:text-white">Acessibilidade</a>
          </div>
          <button 
            className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all" 
            onClick={scrollToTop}
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
