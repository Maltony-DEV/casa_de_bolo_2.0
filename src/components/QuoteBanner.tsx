import React from 'react';

const QuoteBanner: React.FC = () => {
  return (
    <section className="reveal relative h-[400px] rounded-[2.5rem] overflow-hidden flex items-center justify-center text-center px-4 mb-24">
      <img 
        src="https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=2069&auto=format&fit=crop" 
        alt="Bakery texture" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="backdrop-blur-[2px] bg-black/50 absolute inset-0"></div>
      
      <div className="relative z-10 max-w-3xl">
        <h2 className="font-display text-4xl md:text-6xl font-bold uppercase leading-tight tracking-tight mb-8 text-white">
          "A doçura da vida é encontrada nos detalhes artesanais que compartilhamos."
        </h2>
        <p className="text-brand text-3xl font-script rotate-[-3deg]">Maria Alice</p>
      </div>
    </section>
  );
};

export default QuoteBanner;
