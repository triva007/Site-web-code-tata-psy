import React from 'react';
import { CheckIcon } from './Icons';

const points = [
    "L'hypnose désigne un état modifié de conscience également appelé « transe », au cours duquel l'individu est entre l'état de veille et de sommeil.",
    "La thérapie par l'hypnose vise à rendre accessibles des ressources peu exploitées de votre cerveau et à activer vos pouvoirs d'autoguérison.",
    "L'hypnose, telle que je la pratique, permet de reprogrammer l'inconscient, car c'est là que sont stockées les données qui contrôlent une grande partie de nos existences."
];

const IsTherapyForYou: React.FC = () => { // Repurposed for HypnosisIntro
    return (
        <section id="hypnose-intro" className="py-20 bg-brand-bg">
            <div className="container mx-auto px-6">
                <div className="bg-brand-accent rounded-3xl p-8 md:p-12 flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-1/2">
                        <span className="text-brand-secondary font-semibold">Sortir de cette situation grâce à...</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mt-2 mb-6">L'Hypnose</h2>
                        <p className="text-brand-text mb-6">
                          L'hypnose consiste à accéder à un état modifié de conscience pour revisiter la réalité et la façon dont vous la percevez. Cet état hypnotique permet ainsi de reconditionner les pensées et les schémas neuronaux du cerveau, afin de les tourner vers le positif et la sérénité.
                        </p>
                        <ul className="space-y-4">
                            {points.map((point, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-6 h-6 mt-1 bg-brand-secondary rounded-full flex items-center justify-center">
                                        <CheckIcon className="w-4 h-4 text-white" />
                                    </div>
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="lg:w-1/2">
                        <img 
                            src="https://images.unsplash.com/photo-1549490121-39c218557367?q=80&w=800&auto=format&fit=crop"
                            alt="Personne en état de relaxation profonde pendant une séance d'hypnose"
                            className="rounded-2xl shadow-xl w-full h-full object-cover aspect-[4/3]"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default IsTherapyForYou;