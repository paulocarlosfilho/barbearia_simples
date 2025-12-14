import React from 'react';

export const Gallery: React.FC = () => {
  // Using picsum seeds to ensure consistent but random-looking images
  const images = [
    "https://images.unsplash.com/photo-1512864084360-7c0c4d0a0845?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1599351431202-6e0c06e7afbb?q=80&w=800&auto=format&fit=crop", // Nova imagem funcional
    "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=800&auto=format&fit=crop"
  ];

  return (
    <section id="galeria" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <span className="text-gold-500 font-bold tracking-widest uppercase text-sm">Portfólio</span>
            <h2 className="text-4xl font-black text-zinc-900 mt-2">GALERIA ALPHA</h2>
          </div>
          <button className="hidden md:block text-zinc-900 font-bold uppercase tracking-widest border-b-2 border-gold-500 pb-1 hover:text-gold-500 transition-colors">
            Ver Instagram
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((src, index) => (
            <div key={index} className="aspect-square relative group overflow-hidden rounded-lg shadow-lg cursor-pointer">
              <img 
                src={src} 
                alt={`Trabalho ${index + 1}`} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-bold tracking-widest uppercase border border-white px-4 py-2">Ver</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
           <button className="text-zinc-900 font-bold uppercase tracking-widest border-b-2 border-gold-500 pb-1">
            Ver Instagram
          </button>
        </div>
      </div>
    </section>
  );
};