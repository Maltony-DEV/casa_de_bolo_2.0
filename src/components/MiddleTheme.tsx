import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <section className="py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <div className="reveal">
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mb-8">Nossa História</h2>
          <p className="text-sm font-medium text-white/40 mb-8 border-l-2 border-brand pl-4">
            Tradição e paixão pela confeitaria artística desde o primeiro bolo.
          </p>
          <div className="space-y-6 text-white/60 text-sm leading-relaxed">
            <p>
              Na Casa de Bolos Maria Alice, acreditamos que cada celebração merece uma obra de arte comestível. Nossa jornada começou com o desejo de unir receitas tradicionais de família a uma estética contemporânea e sofisticada.
            </p>
            <p>
              Cada ingrediente é escolhido a dedo, priorizando produtores locais e a máxima qualidade. Não entregamos apenas bolos; entregamos memórias doces que permanecem no paladar e no coração de nossos clientes.
            </p>
          </div>
        </div>

        {/* Image Composition */}
        <div className="reveal delay-100 relative">
          <div className="absolute -top-4 -right-4 w-24 h-48 bg-brand rounded-r-2xl z-0"></div>
          <div className="relative z-10 rounded-2xl overflow-hidden h-[500px]">
            <img 
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop" 
              alt="Maria Alice at work" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
