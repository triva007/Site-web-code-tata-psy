import React from 'react';
import { QuoteIcon, StarIcon } from './Icons';

interface Testimonial {
  name: string;
  review: string;
}

const testimonialsData: Testimonial[] = [
  {
    name: "A. Dubois",
    review: "Le Dr. Auvray a fait preuve d'une écoute exceptionnelle et m'a donné des outils concrets pour gérer mon anxiété. Je me sens beaucoup plus apaisé(e) au quotidien. Une thérapeute très humaine et compétente.",
  },
  {
    name: "L. Martin",
    review: "Grâce à la TCC, j'ai pu comprendre et modifier des schémas de pensée qui me bloquaient depuis des années. Le Dr. Auvray est très pédagogue et bienveillante. Je recommande vivement.",
  },
  {
    name: "C. Bernard",
    review: "Un grand merci pour votre professionnalisme. Le bilan neuropsychologique a été une révélation et m'a permis de mettre des mots sur mes difficultés. Le suivi est d'une grande aide.",
  },
  {
    name: "S. Petit",
    review: "Je me suis sentie en confiance dès le premier rendez-vous. C'est un espace où l'on peut parler librement, sans jugement. Les séances m'ont aidé à reprendre confiance en moi.",
  },
];

const TestimonialCard: React.FC<Testimonial> = ({ name, review }) => (
  <div className="flex-shrink-0 w-80 md:w-96 bg-brand-bg p-8 rounded-2xl shadow-lg snap-center relative border border-gray-100">
    <div className="flex items-center mb-4">
        {[...Array(5)].map((_, i) => <StarIcon key={i} className="w-5 h-5 text-yellow-500" />)}
    </div>
    <p className="text-brand-text italic mb-6 text-left">"{review}"</p>
    <p className="font-semibold text-brand-deep-blue text-right">- {name}</p>
    <div className="absolute top-6 right-6">
        <QuoteIcon className="w-12 h-12 text-brand-soft-rose/10" />
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  return (
    <section id="temoignages" className="py-20 bg-brand-light-gray overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-brand-deep-blue mb-4">Ce que disent mes patients</h2>
             <p className="text-lg text-brand-text max-w-2xl mx-auto">
                Des retours qui témoignent d'un cheminement vers le mieux-être.
             </p>
        </div>
        <div className="relative">
            <div className="flex overflow-x-auto space-x-8 pb-8 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-brand-soft-rose scrollbar-track-brand-light-gray">
                {testimonialsData.map((testimonial, index) => (
                    <TestimonialCard key={index} {...testimonial} />
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;