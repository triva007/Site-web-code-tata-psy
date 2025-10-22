import React from 'react';
import { LocationPinIcon, MailIcon, ClockIcon } from './Icons';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-brand-deep-blue text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif mb-4">Contact & Rendez-vous à Paris 17</h2>
            <p className="text-lg text-brand-light-gray max-w-3xl mx-auto">
              Contactez-moi par email pour toute question, pour convenir d'un rendez-vous ou pour planifier votre <strong className="font-semibold">appel découverte gratuit de 15-20 minutes</strong>.
            </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="lg:w-1/2 bg-white/10 p-8 rounded-lg">
            <h3 className="text-2xl font-semibold mb-6">Informations de contact</h3>
            <ul className="space-y-4 text-lg">
              <li className="flex items-start">
                <LocationPinIcon className="w-6 h-6 mr-4 mt-1 text-brand-soft-rose flex-shrink-0"/>
                <div>
                  <span className="font-semibold">45 Bd Gouvion-Saint-Cyr, 75017 Paris</span>
                  <br />
                  <span className="text-sm text-gray-300">Porte Maillot</span>
                </div>
              </li>
              <li className="flex items-center">
                <MailIcon className="w-6 h-6 mr-4 text-brand-soft-rose flex-shrink-0"/>
                <a href="mailto:psy.auvray@gmail.com" className="hover:text-brand-soft-rose transition-colors">psy.auvray@gmail.com</a>
              </li>
              <li className="flex items-start">
                <ClockIcon className="w-6 h-6 mr-4 mt-1 text-brand-soft-rose flex-shrink-0"/>
                <div>
                  <span className="font-semibold">Lundi - Mardi: 9h - 20h</span>
                  <br />
                  <span className="text-sm text-gray-300">Consultations en visio également disponibles</span>
                </div>
              </li>
            </ul>
            <div className="mt-8">
               <a href="mailto:psy.auvray@gmail.com" className="w-full text-center bg-brand-soft-rose text-white px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-transform hover:scale-105 shadow-lg inline-block">
                Envoyer un email
              </a>
            </div>
          </div>
          <div className="lg:w-1/2 h-80 lg:h-auto rounded-lg overflow-hidden shadow-2xl">
            <a href="https://www.google.com/maps/place/45+Bd+Gouvion-Saint-Cyr,+75017+Paris" target="_blank" rel="noopener noreferrer">
              <img 
                src="https://images.unsplash.com/photo-1572177534060-c1a0c1809087?q=80&w=1854&auto=format&fit=crop" 
                alt="Carte montrant l'emplacement du cabinet de psychologue au 45 Bd Gouvion-Saint-Cyr, 75017 Paris"
                className="w-full h-full object-cover"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;