import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative bg-brand-light-gray pt-20 pb-24 md:pt-28 md:pb-32 overflow-hidden">
      <div className="container mx-auto px-6 z-10 relative">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-brand-deep-blue leading-tight mb-6">
              Retrouvez l'équilibre, libérez votre potentiel.
            </h1>
            <p className="text-lg md:text-xl text-brand-text mb-10 max-w-xl mx-auto lg:mx-0">
              Psychologue clinicienne et Thérapeute TCC à Paris 17 (Porte Maillot), je vous accompagne avec bienveillance pour surmonter vos difficultés et retrouver un bien-être durable.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="#contact" className="bg-brand-soft-rose text-white px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-transform hover:scale-105 shadow-lg">
                Prendre Rendez-Vous
              </a>
              <a href="#approches" className="bg-transparent border-2 border-brand-deep-blue text-brand-deep-blue px-8 py-4 rounded-full font-semibold hover:bg-brand-deep-blue hover:text-white transition-colors">
                Découvrir mes approches
              </a>
            </div>
            <p className="text-sm text-brand-text/80 mt-6 italic">
              Je propose un appel découverte gratuit de 15-20 min pour discuter de vos besoins.
            </p>
          </div>
          <div className="lg:w-1/2 flex justify-center lg:justify-end mt-12 lg:mt-0">
            <div className="relative w-80 h-80 lg:w-[450px] lg:h-[450px]">
              <div className="absolute inset-0 bg-brand-soft-rose/20 rounded-full transform scale-110"></div>
              <img 
                src="https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=1887&auto=format&fit=crop"
                alt="Image abstraite et apaisante de formes douces symbolisant la psychologie"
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