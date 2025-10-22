import React from 'react';
import { CheckCircleIcon } from './Icons';

const specialties = [
    'Anxiété (généralisée, sociale, phobies, attaques de panique)',
    'Dépression et troubles de l\'humeur',
    'Trouble obsessionnel-compulsif (TOC)',
    'Trouble du déficit de l\'attention avec ou sans hyperactivité (TDAH)',
    'Trouble du spectre de l\'autisme (TSA) - accompagnement',
    'Bilans neuropsychologiques (QI, TDAH, cognitif)',
    'Gestion du stress et burn-out',
    'Estime de soi et confiance en soi',
];

const Specialties: React.FC = () => {
  return (
    <section id="specialites" className="py-20 bg-brand-bg reveal">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-brand-primary mb-4">Mes spécialités</h2>
          <p className="text-lg text-brand-text max-w-3xl mx-auto">
            J'accompagne adolescents et adultes dans la compréhension et la gestion de diverses problématiques.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                {specialties.map((specialty, index) => (
                    <li key={index} className="flex items-start">
                        <CheckCircleIcon className="w-6 h-6 text-brand-accent mr-3 mt-1 flex-shrink-0" />
                        <span>{specialty}</span>
                    </li>
                ))}
            </ul>
        </div>
      </div>
    </section>
  );
};

export default Specialties;