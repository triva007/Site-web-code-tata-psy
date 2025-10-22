import React from 'react';
import { ArrowUpIcon, LocationPinIcon } from './Icons';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-brand-bg border-t border-brand-light-gray">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="font-serif text-lg font-semibold text-brand-deep-blue">Dr. Johanna Auvray Unglik</p>
            <p className="text-sm text-brand-text">Psychologue Clinicienne - Thérapeute TCC</p>
            <div className="flex items-center justify-center md:justify-start mt-2 text-sm text-brand-text">
                <LocationPinIcon className="w-4 h-4 mr-2 flex-shrink-0" />
                <span>45 Bd Gouvion-Saint-Cyr, 75017 Paris</span>
            </div>
          </div>
          <div className="text-center">
            <p className="text-sm text-brand-text">&copy; {new Date().getFullYear()} - Tous droits réservés.</p>
            <p className="text-xs text-gray-400 mt-1">Spécialités: Anxiété, Dépression, TOC, TDAH, TSA</p>
          </div>
          <button 
            onClick={scrollToTop} 
            className="w-12 h-12 bg-brand-soft-rose rounded-full flex items-center justify-center hover:bg-opacity-80 transition-colors"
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