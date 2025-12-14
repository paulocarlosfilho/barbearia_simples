import React from 'react';
import { Award, Star, Wind } from 'lucide-react';

export const Differentials: React.FC = () => {
  const differentials = [
    {
      icon: <Award className="w-10 h-10 text-gold-500" />,
      title: "Profissionais Certificados",
      description: "Equipe treinada nas melhores academias internacionais de barbearia."
    },
    {
      icon: <Star className="w-10 h-10 text-gold-500" />,
      title: "Atendimento Premium",
      description: "Cafezinho, cerveja artesanal e um papo de qualidade enquanto você aguarda."
    },
    {
      icon: <Wind className="w-10 h-10 text-gold-500" />,
      title: "Ambiente Fresco e Arejado",
      description: "Espaço amplo com ótima circulação de ar, mantendo o frescor ideal para seu conforto."
    }
  ];

  return (
    <section className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {differentials.map((item, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-lg shadow-xl border-l-4 border-gold-500 flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300"
            >
              <div className="mb-6 p-4 bg-gray-50 rounded-full shadow-inner">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-zinc-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};