import React from 'react';

const About: React.FC = () => {
  return (
    <section id="a-propos" className="py-20 bg-brand-light-gray">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="lg:w-1/3">
            <img 
              src="https://images.unsplash.com/photo-1581093450021-4a7360e9a1c8?q=80&w=1887&auto=format&fit=crop"
              alt="Portrait professionnel de Dr. Johanna Auvray Unglik, thérapeute TCC Paris 17"
              className="rounded-lg shadow-2xl object-cover w-full h-auto aspect-[4/5] max-w-sm mx-auto"
            />
          </div>
          <div className="lg:w-2/3 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-serif text-brand-deep-blue mb-4">Dr. Johanna Auvray Unglik</h2>
            <p className="text-xl text-brand-text font-medium mb-6">Psychologue Clinicienne & Thérapeute TCC à Paris 17</p>
            <div className="space-y-4 text-brand-text text-lg leading-relaxed max-w-none">
              <p>
                Diplômée de l'Université de Paris, ma pratique est fondée sur l'écoute, la bienveillance et une approche scientifique rigoureuse. Je crois profondément en la capacité de chacun à surmonter ses difficultés et à développer ses propres ressources.
              </p>
              <p>
                Mon objectif est de vous offrir un espace sécurisant où vous pourrez explorer vos pensées et émotions librement. Ensemble, nous travaillerons à identifier des stratégies concrètes pour vous aider à atteindre un mieux-être durable, en nous appuyant sur les outils validés des Thérapies Cognitives et Comportementales (TCC).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;