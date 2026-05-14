import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, Menu } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-nav shadow-lg' : 'bg-transparent'}`} id="navbar">
      <div className="md:px-12 flex h-20 max-w-[1600px] mx-auto px-6 items-center justify-between">
        
        {/* Links Left */}
        <div className="hidden md:flex items-center gap-8 text-xs font-medium tracking-widest uppercase text-white/60">
          <a href="#" className="hover:text-brand transition-colors text-white">Home</a>
          <a href="#" className="hover:text-brand transition-colors">Produtos</a>
          <a href="#" className="hover:text-brand transition-colors">Sobre</a>
          <a href="#" className="hover:text-brand transition-colors">Contato</a>
        </div>

        {/* Logo Center */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
          <span className="font-display text-2xl font-bold tracking-[0.2em] uppercase text-white">Maria Alice</span>
        </div>

        {/* Icons Right */}
        <div className="flex items-center gap-6">
          <div className="relative group hidden md:block">
            <input 
              type="text" 
              placeholder="Pesquisar..." 
              className="bg-white/5 border border-white/10 rounded-full py-1.5 pl-4 pr-10 text-xs focus:outline-none focus:border-brand w-32 focus:w-48 transition-all duration-300 text-white placeholder-white/30"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-white/50" />
          </div>
          <button className="text-white/80 hover:text-brand transition-colors relative">
            <Heart className="w-5 h-5" />
          </button>
          <button className="text-white/80 hover:text-brand transition-colors relative">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-brand rounded-full text-[8px] flex items-center justify-center text-black font-bold">2</span>
          </button>
          <button className="md:hidden text-white">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
