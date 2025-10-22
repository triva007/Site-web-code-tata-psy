import React from 'react';
import { PhoneIcon } from './Icons';

const DiscoveryCallCTA: React.FC = () => {
  return (
    <section id="discovery-call" className="bg-brand-deep-blue text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row items-center justify-between text-center md:text-left">
          <div>
            <h2 className="text-3xl font-serif mb-2">Prêt(e) à faire le premier pas ?</h2>
            <p className="text-brand-light-gray max-w-2xl">
              Je vous offre un premier échange téléphonique de 15-20 minutes, gratuit et sans engagement, pour discuter de votre situation et voir comment je peux vous aider.
            </p>
          </div>
          <div className="mt-8 md:mt-0 md:ml-8 flex-shrink-0">
            <a 
              href="mailto:psy.auvray@gmail.com?subject=Demande d'appel découverte" 
              className="bg-brand-soft-rose text-white px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-transform hover:scale-105 shadow-lg inline-flex items-center"
            >
              <PhoneIcon className="w-5 h-5 mr-3" />
              Réserver mon appel découverte
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiscoveryCallCTA;
