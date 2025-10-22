import React, { useState, useEffect } from 'react';
import { LogoIcon } from './Icons';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#pourquoi-consulter', label: 'Pourquoi Consulter' },
    { href: '#specialites', label: 'Spécialités' },
    { href: '#approches', label: 'Approches' },
    { href: '#tarifs', label: 'Tarifs' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled || isMenuOpen ? 'bg-brand-bg/80 shadow-md backdrop-blur-sm' : 'bg-transparent'}`} role="banner">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <a href="#" className="flex items-center gap-3 text-xl font-bold text-brand-primary">
            <LogoIcon className="w-8 h-8" />
            <span className="hidden sm:block">Dr. Johanna Auvray Unglik</span>
          </a>
          
          <nav className="hidden md:flex items-center space-x-8" aria-label="Navigation principale">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} className="text-brand-text hover:text-brand-accent transition-colors">{link.label}</a>
            ))}
          </nav>

          <div className="flex items-center">
            <a href="#contact" className="hidden md:inline-block bg-brand-accent text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-opacity-90 transition-all transform hover:scale-105">
              Prendre RDV
            </a>
            <div className="md:hidden ml-4">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Ouvrir le menu">
                <svg className="w-6 h-6 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {isMenuOpen && (
          <nav className="md:hidden mt-4 flex flex-col items-center space-y-4 bg-brand-bg py-4" aria-label="Menu mobile">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-brand-text hover:text-brand-accent transition-colors py-2">{link.label}</a>
            ))}
            <a href="#contact" className="bg-brand-accent text-white px-6 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all transform hover:scale-105 w-full text-center">
              Prendre RDV
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;