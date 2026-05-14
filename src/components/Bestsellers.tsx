import React from 'react';
import { Heart, Plus, ArrowRight } from 'lucide-react';

const LastArrivals: React.FC = () => {
  const products = [
    {
      id: 1,
      name: 'Bolo de Chocolate Belga',
      category: 'Premium Edition',
      price: '180',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 2,
      name: 'Red Velvet Especial',
      category: 'Best Seller',
      price: '220',
      image: 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 3,
      name: 'Bolo de Pistache',
      category: 'Artisanal',
      price: '250',
      image: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 4,
      name: 'Limão Siciliano',
      category: 'Seasonal',
      price: '195',
      image: 'https://images.unsplash.com/photo-1519340333755-56e9c1d04579?q=80&w=800&auto=format&fit=crop'
    }
  ];

  return (
    <section className="reveal bg-white text-black rounded-[2.5rem] p-8 md:p-12 lg:p-16 mb-24 relative overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mb-2">Últimas Criações</h2>
          <p className="text-xs text-neutral-500 max-w-xs">Seleção premium de nossos bolos artesanais mais recentes para a temporada.</p>
        </div>
        <button className="px-6 py-3 rounded-full bg-brand/20 hover:bg-brand text-black font-semibold text-xs uppercase tracking-wide transition-all duration-300 flex items-center gap-2">
          Ver Todos os Produtos
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div key={product.id} className="group cursor-pointer">
            <div className="bg-neutral-100 rounded-2xl overflow-hidden mb-4 relative aspect-[4/5] flex items-center justify-center transition-all duration-300 group-hover:shadow-lg">
              <button className="absolute top-4 right-4 text-neutral-400 hover:text-red-500 transition-colors z-10">
                <Heart className="w-4 h-4" />
              </button>
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="flex justify-between items-end">
              <div>
                <h3 className="font-bold text-sm mb-1">{product.name}</h3>
                <p className="text-xs text-neutral-500">{product.category}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold">R$ {product.price}</span>
                <button className="w-8 h-8 rounded-lg bg-brand/20 hover:bg-brand flex items-center justify-center text-black transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LastArrivals;
