import React from 'react';
import { Instagram, Facebook, Twitter, MapPin, Phone, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 text-white pt-20 pb-10 border-t border-zinc-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Brand */}
          <div>
            <div className="mb-6">
               <h2 className="text-2xl font-black tracking-widest leading-none">ALPHA</h2>
               <p className="text-sm text-gold-500 tracking-[0.3em] font-light">BARBEARIA</p>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Mais do que um corte de cabelo, proporcionamos um momento de cuidado e relaxamento para o homem moderno.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold uppercase tracking-wider mb-6 text-gold-500">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <MapPin className="text-gray-500 shrink-0 mt-1" size={18} />
                <span className="text-gray-300 text-sm">Av. Paulista, 1000 - Bela Vista<br/>São Paulo - SP</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-gray-500 shrink-0" size={18} />
                <span className="text-gray-300 text-sm">(11) 99999-9999</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg font-bold uppercase tracking-wider mb-6 text-gold-500">Horários</h3>
            <ul className="space-y-3">
              <li className="flex justify-between text-sm border-b border-zinc-900 pb-2">
                <span className="text-gray-400 flex items-center gap-2"><Clock size={14}/> Seg - Sex</span>
                <span className="text-white font-semibold">09:00 - 20:00</span>
              </li>
              <li className="flex justify-between text-sm border-b border-zinc-900 pb-2">
                <span className="text-gray-400 flex items-center gap-2"><Clock size={14}/> Sábado</span>
                <span className="text-white font-semibold">09:00 - 18:00</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-gray-400 flex items-center gap-2"><Clock size={14}/> Domingo</span>
                <span className="text-gold-500 font-semibold">Fechado</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            &copy; 2025 Barbearia Alpha. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 text-xs hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="text-gray-500 text-xs hover:text-white transition-colors">Termos</a>
          </div>
        </div>
      </div>
    </footer>
  );
};