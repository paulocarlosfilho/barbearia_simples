import React, { useState, useEffect } from 'react';
import { Menu, X, Scissors } from 'lucide-react';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Corte Masculino', href: '#servicos' },
    { name: 'Navalhado', href: '#servicos' },
    { name: 'Barba', href: '#servicos' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Galeria', href: '#galeria' },
    { name: 'Área do Barbeiro', href: '/admin', isAdmin: true },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 shadow-lg py-2' : 'bg-transparent py-4'
        }`}
    >
      <div className="absolute inset-0 bg-brick-pattern opacity-10 grayscale pointer-events-none z-0" style={{ display: scrolled ? 'block' : 'none' }}></div>

      <div className="container mx-auto px-4 relative z-10 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2 text-white">
          <div className="bg-gold-500 p-2 rounded">
            <Scissors size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-widest leading-none">ALPHA</h1>
            <p className="text-xs text-gold-500 tracking-[0.3em] font-light">BARBEARIA</p>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-semibold uppercase tracking-wide transition-colors ${link.isAdmin
                ? 'text-gold-500 hover:text-gold-400'
                : 'text-gray-300 hover:text-gold-500'
                }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white hover:text-gold-500 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-zinc-900 border-t border-zinc-800 shadow-2xl overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className="flex flex-col py-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`px-6 py-3 transition-colors border-l-4 ${link.isAdmin
                  ? 'text-gold-500 hover:bg-zinc-800 hover:text-gold-400 border-gold-500'
                  : 'text-white hover:bg-zinc-800 hover:text-gold-500 border-transparent hover:border-gold-500'
                }`}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};