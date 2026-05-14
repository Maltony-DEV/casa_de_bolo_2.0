import React from 'react';

const BlogSection: React.FC = () => {
  const posts = [
    {
      id: 1,
      date: '30.03',
      title: 'A Arte de Decorar Bolos com Flores Naturais',
      excerpt: 'Descubra como selecionar e preparar flores para criar decorações deslumbrantes e seguras.',
      image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 2,
      date: '25.03',
      title: 'Dicas para Manter seu Bolo Fresco por Mais Tempo',
      excerpt: 'Segredos profissionais para conservar a umidade e o sabor das suas massas artesanais.',
      image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 3,
      date: '16.03',
      title: 'Tendências de Confeitaria para 2024',
      excerpt: 'Do minimalismo sofisticado às explosões de cores: o que está em alta no mundo dos doces.',
      image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 4,
      date: '10.03',
      title: 'Como Escolher o Bolo Ideal para seu Evento',
      excerpt: 'Guia prático para definir tamanho, sabor e estilo de acordo com o número de convidados.',
      image: 'https://images.unsplash.com/photo-1505976378723-9726b54e9bb9?q=80&w=800&auto=format&fit=crop'
    }
  ];

  return (
    <section className="mb-24">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h2 className="font-display text-4xl font-bold uppercase mb-2">Nosso Blog</h2>
          <p className="text-xs text-white/50">Inspirações, dicas de confeitaria e novidades da nossa cozinha.</p>
        </div>
        <button className="px-6 py-3 rounded-full border border-brand text-brand hover:bg-brand hover:text-black font-semibold text-xs transition-all duration-300">
          Ver Todas as Postagens →
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
        {posts.map((post, index) => (
          <div key={post.id} className={`group reveal cursor-pointer grid grid-cols-1 sm:grid-cols-2 gap-6 items-center delay-${index * 100}`}>
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <div className="absolute top-3 right-3 bg-white text-black text-[10px] font-bold px-2 py-1 rounded">{post.date}</div>
              <img 
                src={post.image} 
                alt={post.title} 
                className="group-hover:scale-105 transition-transform duration-500 w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-medium text-lg mb-3 leading-tight group-hover:text-brand transition-colors">{post.title}</h3>
              <p className="text-xs text-white/50 mb-6 line-clamp-2">{post.excerpt}</p>
              <span className="inline-block px-4 py-2 rounded-full border border-white/20 text-[10px] uppercase tracking-wider group-hover:bg-white group-hover:text-black transition-all">Ler Mais</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
