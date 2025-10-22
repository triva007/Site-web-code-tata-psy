import React from 'react';
import { LocationPinIcon, MailIcon, ClockIcon } from './Icons';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-brand-deep-blue text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif mb-4">Contact & Accès</h2>
            <p className="text-lg text-brand-light-gray max-w-2xl mx-auto">
                Le cabinet est situé à Paris 17ème, à proximité de la Porte Maillot.
            </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
            <div className="lg:w-1/2 bg-white/10 p-8 rounded-xl backdrop-blur-sm">
                <h3 className="text-2xl font-semibold mb-6">Informations</h3>
                <div className="space-y-5">
                    <div className="flex items-start">
                        <LocationPinIcon className="w-6 h-6 mr-4 mt-1 flex-shrink-0 text-brand-soft-rose" />
                        <div>
                            <p className="font-semibold">Adresse</p>
                            <p className="text-brand-light-gray">45 Bd Gouvion-Saint-Cyr, 75017 Paris</p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <MailIcon className="w-6 h-6 mr-4 mt-1 flex-shrink-0 text-brand-soft-rose" />
                        <div>
                            <p className="font-semibold">Email</p>
                            <a href="mailto:psy.auvray@gmail.com" className="text-brand-light-gray hover:text-brand-soft-rose transition">psy.auvray@gmail.com</a>
                        </div>
                    </div>
                     <div className="flex items-start">
                        <ClockIcon className="w-6 h-6 mr-4 mt-1 flex-shrink-0 text-brand-soft-rose" />
                        <div>
                            <p className="font-semibold">Horaires</p>
                            <p className="text-brand-light-gray">Lundi & Mardi : 9h - 20h (Consultations en visio également disponibles)</p>
                        </div>
                    </div>
                </div>
                 <div className="mt-8">
                    <a 
                        href="https://www.doctolib.fr/" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="bg-brand-soft-rose text-white w-full text-center px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-transform hover:scale-105 shadow-lg inline-block"
                    >
                        Prendre rendez-vous sur Doctolib
                    </a>
                    <p className="text-xs text-center mt-2 text-white/70">Mentionnez "Appel Découverte" dans votre message si vous le souhaitez.</p>
                 </div>
            </div>
            <div className="lg:w-1/2 h-80 lg:h-96 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                    src="https://images.unsplash.com/photo-1596423901469-3a32338b86a8?q=80&w=1200&auto=format&fit=crop"
                    alt="Carte montrant la localisation du cabinet de psychologue à Paris 17"
                    className="w-full h-full object-cover"
                />
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;