import React from 'react';
import { Button } from './Button';

interface ServiceCardProps {
  title: string;
  description: string;
  price: string;
  image: string;
  onBook: () => void;
  isSystemActive: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, price, image, onBook, isSystemActive }) => (
  <div className="group bg-white rounded-lg overflow-hidden border border-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col h-full">
    <div className="h-48 overflow-hidden relative">
      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
      <img src={image} alt={title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
    </div>
    <div className="p-8 flex-1 flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-zinc-800 group-hover:text-gold-500 transition-colors uppercase">{title}</h3>
        {isSystemActive && (
          <span className="text-lg font-bold text-gold-600">{price}</span>
        )}
      </div>
      <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">
        {description}
      </p>

      {isSystemActive && (
        <div className="mt-auto">
          <Button
            className="w-full"
            onClick={onBook}
          >
            Reservar
          </Button>
        </div>
      )}
    </div>
  </div>
);

interface ServicesProps {
  onBook: (service: string) => void;
  isSystemActive: boolean;
}

export const Services: React.FC<ServicesProps> = ({ onBook, isSystemActive }) => {
  const services = [
    {
      title: "Corte Masculino",
      description: "Análise de perfil, lavagem especial, corte preciso com tesoura ou máquina e finalização com produtos premium.",
      price: "R$ 60",
      image: "https://images.unsplash.com/photo-1585747833206-75b15637f768?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Navalhado & Barba",
      description: "Protocolo completo com toalha quente, espuma densa, lâmina descartável e hidratação pós-barba com óleos essenciais.",
      price: "R$ 50",
      image: "https://images.unsplash.com/photo-1503951914875-befbb7135952?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Corte + Barba",
      description: "A experiência Alpha completa. Renove seu visual com nosso combo exclusivo e saia com a confiança renovada.",
      price: "R$ 100",
      image: "https://images.unsplash.com/photo-1512690459411-b9245aed6191?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-gold-500 font-bold tracking-widest uppercase text-sm">O que oferecemos</span>
          <h2 className="text-4xl font-black text-zinc-900 mt-2">NOSSOS SERVIÇOS</h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              {...service}
              onBook={() => onBook(service.title)}
              isSystemActive={isSystemActive}
            />
          ))}
        </div>
      </div>
    </section>
  );
};