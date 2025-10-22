
import React from 'react';
import { BrainIcon, HeartIcon, RefreshIcon } from './Icons';

interface Benefit {
  icon: React.ReactNode;
  description: string;
}

const benefitsData: Benefit[] = [
  {
    icon: <HeartIcon className="w-12 h-12 text-brand-primary" />,
    description: "Faire disparaître les sentiments et les émotions liés à une <strong class='font-semibold'>expérience traumatisante</strong>, un deuil ou à un <strong class='font-semibold'>souvenir douloureux du passé</strong>",
  },
  {
    icon: <BrainIcon className="w-12 h-12 text-brand-primary" />,
    description: "Créer des nouveaux schémas neuronaux positifs pour faire disparaître le <strong class='font-semibold'>stress</strong>, les <strong class='font-semibold'>angoisses</strong>, l'<strong class='font-semibold'>anxiété</strong>",
  },
  {
    icon: <RefreshIcon className="w-12 h-12 text-brand-primary" />,
    description: "Enlever des comportements et des réflexes ancrés dans votre cerveau : <strong class='font-semibold'>phobies, tabagisme, insomnie</strong>",
  },
];

const Benefits: React.FC = () => {
  return (
    <section id="benefits" className="py-20 bg-brand-secondary">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-brand-primary mb-4">L'hypnose peut littéralement transformer votre vie</h2>
        <p className="text-lg text-brand-text max-w-3xl mx-auto mb-12">
          Je vous accompagne pour faire disparaître ce qui entrave votre épanouissement.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {benefitsData.map((benefit, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg text-center transform transition-transform hover:-translate-y-2">
              <div className="flex justify-center mb-6">{benefit.icon}</div>
              <p className="text-brand-text" dangerouslySetInnerHTML={{ __html: benefit.description }}></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
