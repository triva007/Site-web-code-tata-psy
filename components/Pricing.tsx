import React from 'react';
import { EuroIcon, DocumentIcon } from './Icons';

const Pricing: React.FC = () => {
  return (
    <section id="tarifs" className="py-20 bg-brand-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-brand-deep-blue mb-4">Tarifs & Prise en charge</h2>
          <p className="text-lg text-brand-text max-w-3xl mx-auto">
            Les séances ne sont pas remboursées par la Sécurité Sociale, mais de nombreuses mutuelles proposent une prise en charge. Une facture vous sera fournie.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-brand-light-gray p-8 rounded-xl shadow-md border border-gray-200">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-brand-soft-rose/10 p-3 rounded-full">
                <EuroIcon className="w-8 h-8 text-brand-soft-rose" />
              </div>
              <h3 className="text-2xl font-semibold text-brand-deep-blue">Séance de thérapie</h3>
            </div>
            <p className="text-4xl font-bold text-brand-deep-blue mb-4">90€</p>
            <ul className="text-brand-text space-y-2">
              <li>• Consultation individuelle (adulte, adolescent)</li>
              <li>• Durée : 45-50 minutes</li>
              <li>• En cabinet ou en visio</li>
            </ul>
          </div>
          <div className="bg-brand-light-gray p-8 rounded-xl shadow-md border border-gray-200">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-brand-soft-rose/10 p-3 rounded-full">
                <DocumentIcon className="w-8 h-8 text-brand-soft-rose" />
              </div>
              <h3 className="text-2xl font-semibold text-brand-deep-blue">Bilan neuropsychologique</h3>
            </div>
            <p className="text-4xl font-bold text-brand-deep-blue mb-4">280-380€</p>
             <ul className="text-brand-text space-y-2">
              <li>• Inclut l'entretien initial, la passation, l'analyse et la restitution</li>
              <li>• Bilan d'efficience intellectuelle (QI)</li>
              <li>• Bilan TDAH ou neurocognitif complet</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;