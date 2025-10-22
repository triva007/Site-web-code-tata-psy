import React from 'react';
import { ClockIcon, UserIcon, VideoCameraIcon, CheckCircleIcon } from './Icons';

const Pricing: React.FC = () => {
  return (
    <section id="tarifs" className="py-20 bg-brand-light-gray">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-brand-deep-blue mb-4">Tarifs</h2>
        <p className="text-lg text-brand-text max-w-3xl mx-auto mb-12">
          Des tarifs clairs pour un accompagnement transparent. Les séances peuvent avoir lieu au cabinet ou en visioconférence.
        </p>
        <div className="flex flex-col md:flex-row justify-center items-stretch gap-8 max-w-4xl mx-auto">
          
          <div className="flex-1 bg-brand-bg p-8 rounded-lg shadow-lg border-t-4 border-brand-soft-rose">
            <h3 className="text-2xl font-semibold text-brand-deep-blue mb-4">Séance de Thérapie</h3>
            <p className="text-4xl font-bold text-brand-deep-blue mb-6">90€</p>
            <ul className="space-y-3 text-brand-text text-left">
              <li className="flex items-center"><UserIcon className="w-5 h-5 mr-3 text-brand-soft-rose"/>Adulte ou adolescent</li>
              <li className="flex items-center"><ClockIcon className="w-5 h-5 mr-3 text-brand-soft-rose"/>Durée de 50 minutes</li>
              <li className="flex items-center"><VideoCameraIcon className="w-5 h-5 mr-3 text-brand-soft-rose"/>En cabinet ou en visio</li>
            </ul>
          </div>
          
          <div className="flex-1 bg-brand-bg p-8 rounded-lg shadow-lg border-t-4 border-brand-deep-blue">
            <h3 className="text-2xl font-semibold text-brand-deep-blue mb-4">Bilan Neuropsychologique</h3>
            <p className="text-4xl font-bold text-brand-deep-blue mb-6">280€ - 380€</p>
            <ul className="space-y-3 text-brand-text text-left">
                <li className="flex items-start"><CheckCircleIcon className="w-5 h-5 mr-3 mt-1 text-brand-soft-rose flex-shrink-0"/>Évaluation complète (TDAH, TSA, HPI...)</li>
                <li className="flex items-start"><CheckCircleIcon className="w-5 h-5 mr-3 mt-1 text-brand-soft-rose flex-shrink-0"/>Entretien, passation des tests, restitution</li>
                <li className="flex items-start"><CheckCircleIcon className="w-5 h-5 mr-3 mt-1 text-brand-soft-rose flex-shrink-0"/>Tarif final sur devis personnalisé</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Pricing;