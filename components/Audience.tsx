
import React from 'react';
import { CheckCircleIcon, PhoneIcon } from './Icons';

const Audience: React.FC = () => {
  const points = [
    "Toutes les personnes qui ont un <strong class='font-semibold'>mal-être profond</strong> et qui subissent constamment du <strong class='font-semibold'>stress, de l'angoisse, des peurs, des phobies...</strong>",
    "Toutes les personnes qui ont eu une <strong class='font-semibold'>expérience traumatisante</strong> par le passé qui les <strong class='font-semibold'>limite dans leur vie</strong> et dans leur épanouissement aujourd'hui.",
    "Toutes les personnes qui ont des <strong class='font-semibold'>comportements et des réflexes néfastes</strong> pour leur <strong class='font-semibold'>santé : tabagisme</strong>, une addiction..."
  ];

  return (
    <section id="audience" className="py-20 bg-brand-primary text-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-serif mb-12">Je m'adresse à toutes les personnes qui...</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {points.map((point, index) => (
            <div key={index} className="bg-white/10 p-6 rounded-lg text-left backdrop-blur-sm">
              <CheckCircleIcon className="w-8 h-8 text-brand-secondary mb-4" />
              <p className="text-base" dangerouslySetInnerHTML={{ __html: point }}></p>
            </div>
          ))}
        </div>
         <div className="mt-12 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <a href="#contact" className="bg-brand-secondary text-brand-primary px-8 py-3 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-transform hover:scale-105 shadow-lg flex items-center justify-center">
            <PhoneIcon className="w-5 h-5 mr-2" />
            Appel Découverte
          </a>
          <a href="#location" className="bg-transparent border-2 border-brand-secondary text-brand-secondary px-8 py-3 rounded-full text-lg font-semibold hover:bg-brand-secondary hover:text-brand-primary transition-colors shadow-lg">
            Consultation sur place
          </a>
        </div>
      </div>
    </section>
  );
};

export default Audience;
