
import React from 'react';
import { PhoneIcon } from './Icons';

const FinalCTA: React.FC = () => {
  return (
    <section id="contact" className="relative py-24 bg-brand-primary overflow-hidden">
        <div 
            className="absolute inset-0 bg-cover bg-center opacity-10" 
            style={{backgroundImage: "url('https://picsum.photos/id/219/1920/1080')"}}
        ></div>
      <div className="relative container mx-auto px-6 text-center text-white">
        <h2 className="text-4xl md:text-5xl font-serif mb-6">
          Venez découvrir tout ce que <br/> l'hypnose peut vous apporter.
        </h2>
        <div className="mt-10 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <a href="#contact" className="bg-brand-secondary text-brand-primary px-8 py-4 rounded-full text-xl font-bold hover:bg-opacity-90 transition-transform hover:scale-105 shadow-lg flex items-center justify-center">
            <PhoneIcon className="w-6 h-6 mr-3" />
            Appel Découverte
          </a>
          <a href="#location" className="bg-transparent border-2 border-brand-secondary text-brand-secondary px-8 py-4 rounded-full text-xl font-bold hover:bg-brand-secondary hover:text-brand-primary transition-colors shadow-lg">
            Consultation sur place
          </a>
        </div>
        <p className="mt-6 text-brand-secondary">Échangeons ensemble sur vos besoins</p>
      </div>
    </section>
  );
};

export default FinalCTA;
