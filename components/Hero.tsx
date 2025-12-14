import React from 'react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  const handleViewServices = () => {
    document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center bg-zinc-900 overflow-hidden">
      {/* Background Image/Pattern with Grayscale and Overlay */}
      <div className="absolute inset-0 bg-brick-pattern grayscale opacity-50"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent"></div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="mb-4 inline-block">
          <span className="bg-gold-500/20 text-gold-500 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider border border-gold-500/30">
            Desde 2015
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
          BARBEARIA ALPHA <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
            SEU ESTILO, NOSSA ARTE
          </span>
        </h1>

        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
          Experiência premium em cortes clássicos e modernos.
          Agende seu horário de forma rápida e prática.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button onClick={handleViewServices} className="min-w-[280px] relative overflow-hidden group">
            <span className="relative z-10">Ver Serviços e Agendar</span>
            <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></div>
          </Button>

          <Button
            variant="outline"
            onClick={() => window.location.href = '/admin'}
            className="min-w-[280px]"
          >
            Torne-se Parceiro
          </Button>
        </div>
      </div>
    </section>
  );
};