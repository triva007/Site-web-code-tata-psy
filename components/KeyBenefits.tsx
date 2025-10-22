import React from 'react';
import { CustomSessionIcon, FastReliefIcon, EasyAccessIcon } from './Icons';

const benefits = [
    {
      icon: <CustomSessionIcon className="w-8 h-8 text-brand-primary" />,
      title: "Séances personnalisées",
      text: "Chaque séance est adaptée à vos besoins uniques."
    },
    {
      icon: <FastReliefIcon className="w-8 h-8 text-brand-primary" />,
      title: "Soulagement rapide",
      text: "Dès les premières séances, des changements concrets."
    },
    {
      icon: <EasyAccessIcon className="w-8 h-8 text-brand-primary" />,
      title: "Cabinet facile d'accès",
      text: "Parking à proximité et horaires flexibles."
    }
  ];

const KeyBenefits: React.FC = () => {
  return (
    <section id="key-benefits" className="py-16 bg-brand-primary">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-4">
                <div className="flex-shrink-0 bg-brand-secondary p-4 rounded-2xl">
                    {benefit.icon}
                </div>
                <div>
                    <h3 className="text-lg font-bold text-white">{benefit.title}</h3>
                    <p className="text-white/80">{benefit.text}</p>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyBenefits;