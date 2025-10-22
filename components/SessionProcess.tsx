import React from 'react';
import { BrainIcon, HeartIcon, RefreshIcon } from './Icons';

const benefits = [
  {
    icon: <HeartIcon className="w-10 h-10 text-brand-secondary" />,
    title: 'Libération Émotionnelle',
    description: "Faire disparaître les sentiments liés à une expérience traumatisante, un deuil ou un souvenir douloureux du passé."
  },
  {
    icon: <BrainIcon className="w-10 h-10 text-brand-secondary" />,
    title: 'Nouveaux Schémas',
    description: "Créer des schémas neuronaux positifs pour faire disparaître le stress, les angoisses, et l'anxiété."
  },
  {
    icon: <RefreshIcon className="w-10 h-10 text-brand-secondary" />,
    title: 'Changement de Comportement',
    description: "Enlever des réflexes ancrés dans votre cerveau : phobies, tabagisme, insomnie, et autres addictions."
  },
];

const SessionProcess: React.FC = () => { // Repurposed for Benefits
  return (
    <section id="benefices" className="py-20 bg-brand-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-secondary font-semibold">Transformation</span>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mt-2">L'hypnose peut littéralement transformer votre vie</h2>
          <p className="text-lg text-brand-text max-w-3xl mx-auto mt-4">
            Je vous accompagne pour faire disparaître ce qui entrave votre épanouissement.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="bg-brand-accent p-8 rounded-2xl shadow-lg border border-gray-200 text-center transform transition-transform hover:-translate-y-2">
              <div className="flex justify-center mb-4">{benefit.icon}</div>
              <h3 className="mb-2 font-bold text-xl text-brand-primary">{benefit.title}</h3>
              <p className="text-brand-text">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SessionProcess;