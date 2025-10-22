
import React from 'react';
import { CheckCircleIcon } from './Icons';

const HypnosisIntro: React.FC = () => {
  const points = [
    "L'hypnose désigne un état modifié de conscience également appelé « transe », au cours duquel l'individu est entre l'état de veille et de sommeil.",
    "La thérapie par l'hypnose vise à rendre accessibles au sujet des ressources peu exploitées de son cerveau et à activer ses pouvoirs d'autoguérison à l'aide de suggestions réalisées durant cet état modifié de conscience.",
    "L'hypnose, telle que je la pratique, permet de reprogrammer l'inconscient, car c'est à cet endroit que sont stockées des centaines de milliers de données qui contrôlent une grande partie de nos existences."
  ];

  return (
    <section id="what-is-hypnosis" className="py-20 bg-brand-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-lg text-brand-text mb-2">Je peux vous permettre de sortir de cette situation grâce à...</p>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-primary">L'hypnose</h2>
        </div>
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="lg:w-1/2">
            <img 
              src="https://picsum.photos/id/1012/800/800" 
              alt="Consultation d'hypnose"
              className="rounded-lg shadow-2xl object-cover w-full h-auto aspect-square max-w-md mx-auto"
            />
          </div>
          <div className="lg:w-1/2">
            <p className="mb-8 text-lg text-gray-700 leading-relaxed">
              L'hypnose consiste à accéder à un état modifié de conscience pour revisiter la réalité et la façon dont vous la percevez. Cet état hypnotique permet ainsi de reconditionner les pensées et les schémas neuronaux du cerveau, afin de les tourner vers le positif et la sérénité.
            </p>
            <ul className="space-y-4">
              {points.map((point, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircleIcon className="w-6 h-6 text-brand-primary mr-3 mt-1 flex-shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HypnosisIntro;
