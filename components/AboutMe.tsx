
import React from 'react';
import { CheckCircleIcon } from './Icons';

const AboutMe: React.FC = () => {
  const bioPoints = [
    "Aînée d'une fratrie de trois, j'ai très tôt développé un sens des responsabilités et une grande capacité d'écoute. J'ai grandi entre la région parisienne et l'étranger, ce qui m'a offert une ouverture sur le monde et une curiosité naturelle pour les autres.",
    "Après des études supérieures en économie et gestion, j'ai évolué pendant plus de 15 ans dans l'industrie cosmétique et pharmaceutique. Ces expériences m'ont permis de développer des compétences en communication, en accompagnement et en compréhension des besoins humains.",
    "Un jour, j'ai ressenti l'envie profonde de donner un nouveau sens à ma carrière. J'ai alors entrepris une formation en hypnose et en PNL, une révélation qui m'a permis de mettre mon écoute et mon expérience au service de l'accompagnement des autres vers leur mieux-être."
  ];

  return (
    <section id="about" className="py-20 bg-brand-light">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <div className="lg:w-2/5">
           <div className="text-left mb-8 lg:mb-0">
            <p className="text-lg text-brand-text mb-2">Mais qui suis-je pour vous promettre cela ?</p>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-primary">Je suis Marie Kaiser Lamy, <br/>hypnothérapeute</h2>
          </div>
        </div>
        <div className="lg:w-3/5">
          <ul className="space-y-6">
            {bioPoints.map((point, index) => (
              <li key={index} className="flex items-start bg-white p-6 rounded-lg shadow-sm">
                <CheckCircleIcon className="w-7 h-7 text-brand-accent mr-4 mt-1 flex-shrink-0" />
                <span className="text-gray-700">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
