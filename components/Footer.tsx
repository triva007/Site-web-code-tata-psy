import React from 'react';
import { ArrowUpIcon, LogoIcon } from './Icons';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-brand-light-gray border-t border-gray-200">
      <div className="container mx-auto px-6 py-8">
        <div className="relative flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="flex items-center gap-3">
            <LogoIcon className="w-10 h-10" />
            <div>
              <p className="font-bold text-brand-deep-blue">Dr. Johanna Auvray Unglik</p>
              <p className="text-sm text-brand-text">Psychologue Clinicienne - Paris 17</p>
            </div>
          </div>
          <div className="text-sm text-brand-text">
            &copy; {new Date().getFullYear()} Johanna Auvray Unglik - Tous droits réservés.
          </div>
          <button 
            onClick={scrollToTop} 
            className="w-12 h-12 bg-brand-soft-rose rounded-full flex items-center justify-center hover:bg-opacity-80 transition-colors absolute -top-14 right-0 md:static"
            aria-label="Retour en haut de la page"
          >
            <ArrowUpIcon className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;