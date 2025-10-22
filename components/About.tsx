import React from 'react';
import { CheckIcon } from './Icons';

const About: React.FC = () => {

  return (
    <section id="a-propos" className="py-20 bg-brand-light-gray relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-serif text-brand-deep-blue mb-6">Dr. Johanna Auvray Unglik, votre psychologue à Paris 17</h2>
            <p className="mb-6 text-brand-text">
                Psychologue clinicienne diplômée, je suis spécialisée en Thérapies Comportementales et Cognitives (TCC). Mon approche est intégrative, ce qui signifie que j'adapte mes outils à votre singularité, en m'appuyant sur des méthodes validées scientifiquement.
            </p>
            <ul className="space-y-3">
                <li className="flex items-center gap-3"><CheckIcon className="w-5 h-5 text-brand-soft-rose" /><span>Approche collaborative et bienveillante</span></li>
                <li className="flex items-center gap-3"><CheckIcon className="w-5 h-5 text-brand-soft-rose" /><span>Thérapies fondées sur les preuves</span></li>
                <li className="flex items-center gap-3"><CheckIcon className="w-5 h-5 text-brand-soft-rose" /><span>Cadre confidentiel et sécurisant</span></li>
            </ul>
             <p className="mt-6 text-brand-text">
                Mon objectif est de vous fournir les clés pour mieux comprendre votre fonctionnement et devenir autonome dans la gestion de vos difficultés.
            </p>
          </div>
           <div className="lg:w-1/2 flex justify-center">
            <img 
              src="https://images.unsplash.com/photo-1580894908361-967195033215?q=80&w=1887&auto=format&fit=crop"
              alt="Portrait professionnel de Dr. Johanna Auvray Unglik, psychologue TCC Paris 17"
              className="rounded-2xl shadow-2xl object-cover w-full h-auto aspect-[4/5] max-w-sm mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;