import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="bg-brand-bg pt-20 pb-10 md:pt-32 md:pb-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-deep-blue leading-tight mb-4">
              Retrouvez équilibre et bien-être intérieur.
            </h1>
            <p className="text-lg md:text-xl text-brand-text mb-8 max-w-lg mx-auto md:mx-0">
              Psychologue clinicienne à Paris 17. Thérapies Cognitives et Comportementales (TCC) pour adultes et adolescents.
            </p>
            <div className="flex flex-col sm:flex-row justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="mailto:psy.auvray@gmail.com" className="bg-brand-deep-blue text-white px-8 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-transform hover:scale-105 shadow-lg">
                Prendre Rendez-vous
              </a>
              <a href="#specialites" className="bg-transparent border-2 border-brand-deep-blue text-brand-deep-blue px-8 py-3 rounded-full font-semibold hover:bg-brand-deep-blue hover:text-white transition-colors">
                Mes spécialités
              </a>
            </div>
             <p className="mt-6 text-center md:text-left text-sm text-brand-text">
              Pas encore sûr(e) ? <a href="#contact" className="font-semibold text-brand-deep-blue underline hover:text-brand-soft-rose">Planifiez un appel découverte gratuit de 15 min.</a>
            </p>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-brand-soft-rose rounded-full transform -rotate-12"></div>
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286de2?q=80&w=1888&auto=format&fit=crop" 
                alt="Dr Johanna Auvray Unglik, psychologue clinicienne Paris 17"
                className="absolute inset-0 w-full h-full object-cover rounded-full shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;