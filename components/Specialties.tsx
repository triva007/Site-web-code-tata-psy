import React from 'react';
import { CheckCircleIcon } from './Icons';

const Specialties: React.FC = () => {
  const specialties = [
    "Anxiété & Attaques de panique",
    "Dépression & Troubles de l'humeur",
    "Troubles Obsessionnels Compulsifs (TOC)",
    "Trouble du Déficit de l'Attention (TDAH)",
    "Trouble du Spectre de l'Autisme (TSA)",
    "Bilans neuropsychologiques",
    "Gestion du stress & Burn-out",
    "Affirmation de soi & Confiance en soi"
  ];

  return (
    <section id="specialites" className="py-20 bg-brand-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-brand-deep-blue mb-4">Spécialités</h2>
          <p className="text-lg text-brand-text max-w-3xl mx-auto">
            J'accompagne les adultes et adolescents sur diverses problématiques grâce à une approche intégrative et personnalisée, principalement basée sur les TCC.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <ul className="grid sm:grid-cols-2 gap-x-12 gap-y-6">
            {specialties.map((item, index) => (
              <li key={index} className="flex items-center">
                <CheckCircleIcon className="w-6 h-6 text-brand-soft-rose mr-3 flex-shrink-0" />
                <span className="text-brand-text text-lg">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Specialties;