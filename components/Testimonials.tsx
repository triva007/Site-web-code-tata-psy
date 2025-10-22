import React from 'react';
import { QuoteIcon } from './Icons';

interface Testimonial {
  name: string;
  review: string;
}

const testimonialsData: Testimonial[] = [
  {
    name: "A. L.",
    review: "Une écoute exceptionnelle et une aide précieuse pour surmonter mon anxiété. Je me sens beaucoup plus outillée aujourd'hui. Merci infiniment.",
  },
  {
    name: "M. P.",
    review: "Johanna Auvray a su créer un climat de confiance immédiat. Son approche pragmatique et humaine m'a permis de faire de réels progrès.",
  },
  {
    name: "C. B.",
    review: "Professionnelle, bienveillante et très compétente. Je recommande vivement ce cabinet pour quiconque cherche un soutien psychologique de qualité.",
  },
];

const TestimonialCard: React.FC<Testimonial> = ({ name, review }) => (
  <div className="flex-shrink-0 w-80 md:w-96 bg-brand-bg p-8 rounded-lg shadow-lg snap-center transform transition-transform hover:scale-105">
    <QuoteIcon className="w-10 h-10 text-brand-soft-rose mb-4" />
    <p className="text-brand-text italic mb-6">"{review}"</p>
    <p className="font-semibold text-brand-deep-blue text-right">- {name}</p>
  </div>
);

const Testimonials: React.FC = () => {
  return (
    <section id="temoignages" className="py-20 bg-brand-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-brand-deep-blue mb-4">Ce que disent mes patients</h2>
        </div>
        <div className="flex overflow-x-auto space-x-8 pb-8 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-brand-soft-rose scrollbar-track-brand-light-gray">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;