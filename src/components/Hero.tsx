import React from 'react';
import { ArrowUpRight, ArrowUp, ArrowDown, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 min-h-[600px] md:h-[80vh] max-h-[900px] mt-24">
      
      {/* Left Hero Card */}
      <div className="reveal lg:col-span-5 md:p-12 lg:p-16 flex flex-col overflow-hidden group bg-[#3a3532] rounded-[2rem] p-8 relative justify-center">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] pointer-events-none"></div>
        
        <div className="relative z-10">
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-[0.9] tracking-tight mb-8">
            Bolos Artísticos<br />
            <span className="text-white/90">& Artesanais</span>
          </h1>
          <p className="text-white/60 text-sm max-w-sm leading-relaxed mb-10">
            Criados com ingredientes selecionados e o toque artesanal que só a Maria Alice proporciona. O sabor da tradição com a elegância moderna.
          </p>
          
          <button className="bg-brand hover:bg-white hover:scale-105 text-black font-semibold text-sm uppercase tracking-wide px-8 py-4 rounded-full transition-all duration-300 shadow-[0_10px_30px_rgba(224,168,126,0.3)] w-fit">
            Conheça o Cardápio
          </button>
        </div>

        <div className="flex gap-3 opacity-60 mt-auto pt-12 items-center">
          <MapPin className="w-4 h-4 text-brand" />
          <span className="uppercase text-[10px] font-medium tracking-wider">
            G-78, near Metro Pillar no. 39, Vijay Chowk Area, Block H, Guru Nanak Pura, Laxmi Nagar, New Delhi, Delhi, 110092
          </span>
        </div>
      </div>

      {/* Right Hero Image */}
      <div className="reveal delay-100 lg:col-span-7 relative rounded-[2rem] overflow-hidden group h-[500px] lg:h-auto">
        <img 
          src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=2069&auto=format&fit=crop" 
          alt="Premium Cake" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        <div className="bg-gradient-to-t from-black/60 to-transparent absolute inset-0"></div>

        {/* Floating Controls */}
        <div className="absolute top-8 right-8">
          <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 hover:bg-white hover:text-black transition-all duration-300 group/btn">
            <ArrowUpRight className="w-5 h-5 group-hover/btn:rotate-45 transition-transform" />
          </button>
        </div>

        <div className="absolute bottom-8 right-8 flex flex-col gap-3">
          <button className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform">
            <ArrowUp className="w-4 h-4" />
          </button>
          <button className="w-10 h-10 rounded-full bg-black/50 backdrop-blur text-white flex items-center justify-center border border-white/10 hover:bg-brand hover:border-brand transition-colors">
            <ArrowDown className="w-4 h-4" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-2">
          <div className="w-1.5 h-6 bg-white rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-white/30 rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-white/30 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
