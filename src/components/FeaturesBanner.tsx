import React from 'react';
import { Truck, BadgeCheck, Sparkles, ShieldCheck } from 'lucide-react';

const FeaturesBanner: React.FC = () => {
  return (
    <section className="reveal delay-200 py-16 px-6 border-b border-white/5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="flex flex-col items-center text-center gap-4 group">
          <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-black transition-all duration-300">
            <Truck className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium uppercase tracking-wider text-white/70">Entrega Rápida & Segura</span>
        </div>
        <div className="flex flex-col items-center text-center gap-4 group">
          <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-black transition-all duration-300">
            <BadgeCheck className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium uppercase tracking-wider text-white/70">Ingredientes Premium</span>
        </div>
        <div className="flex flex-col items-center text-center gap-4 group">
          <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-black transition-all duration-300">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium uppercase tracking-wider text-white/70">Feito à Mão com Amor</span>
        </div>
        <div className="flex flex-col items-center text-center gap-4 group">
          <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-black transition-all duration-300">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium uppercase tracking-wider text-white/70">Pagamento 100% Seguro</span>
        </div>
      </div>
    </section>
  );
};

export default FeaturesBanner;
