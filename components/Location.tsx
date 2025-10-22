
import React from 'react';
import { LocationPinIcon } from './Icons';

const Location: React.FC = () => {
  return (
    <section id="location" className="py-20 bg-brand-secondary">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-brand-primary mb-4">
          Je vous accueille dans mon <span className="text-brand-accent">cabinet privé situé à Caen</span>
        </h2>
        <div className="flex items-center justify-center text-lg text-brand-text mb-8">
          <LocationPinIcon className="w-5 h-5 mr-2" />
          <span>33 rue d'Hastings, 14000 Caen</span>
        </div>
        <div className="max-w-4xl mx-auto rounded-lg shadow-2xl overflow-hidden">
          <a href="https://www.google.com/maps/place/33+Rue+d'Hastings,+14000+Caen,+France" target="_blank" rel="noopener noreferrer">
            <img 
              src="https://picsum.photos/seed/map/1200/600" 
              alt="Carte de localisation du cabinet à Caen" 
              className="w-full h-auto object-cover"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Location;
