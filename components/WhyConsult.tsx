import React from 'react';
import { BrainIcon, HeartIcon, UsersIcon } from './Icons';

const WhyConsult: React.FC = () => {
  const reasons = [
    {
      icon: <HeartIcon className="w-10 h-10 text-brand-soft-rose mb-4" />,
      title: "Mieux gérer ses émotions",
      text: "Apprenez à comprendre et réguler l'anxiété, la tristesse ou la colère pour une vie plus sereine."
    },
    {
      icon: <BrainIcon className="w-10 h-10 text-brand-soft-rose mb-4" />,
      title: "Surmonter une épreuve",
      text: "Recevez un soutien pour traverser un deuil, une séparation, un burn-out ou un traumatisme."
    },
    {
      icon: <UsersIcon className="w-10 h-10 text-brand-soft-rose mb-4" />,
      title: "Améliorer ses relations",
      text: "Développez des compétences pour communiquer plus sainement et construire des liens plus forts."
    }
  ];

  return (
    <section id="pourquoi-consulter" className="py-20 bg-brand-light-gray">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-brand-deep-blue mb-4">Un espace pour vous, en toute confiance</h2>
        <p className="text-lg text-brand-text max-w-3xl mx-auto mb-12">
          La thérapie est une démarche personnelle pour prendre soin de sa santé mentale. Voici quelques raisons de consulter.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-brand-bg p-8 rounded-lg shadow-md text-center transform transition-transform hover:-translate-y-2">
              {reason.icon}
              <h3 className="text-xl font-semibold text-brand-deep-blue mb-2">{reason.title}</h3>
              <p className="text-brand-text">{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyConsult;