import React, { useState } from 'react';
import { PlusIcon, MinusIcon } from './Icons';

interface FaqItemProps {
  question: string;
  children: React.ReactNode;
}

const FaqItem: React.FC<FaqItemProps> = ({ question, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left"
        aria-expanded={isOpen}
      >
        <h3 className="text-lg font-semibold text-brand-deep-blue">{question}</h3>
        <span className="flex-shrink-0 ml-4">
          {isOpen ? <MinusIcon className="w-6 h-6 text-brand-soft-rose" /> : <PlusIcon className="w-6 h-6 text-brand-text" />}
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
            <div className="pt-4 text-brand-text leading-relaxed">
                {children}
            </div>
        </div>
      </div>
    </div>
  );
};

const Faq: React.FC = () => {
  return (
    <section id="faq" className="py-20 bg-brand-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-brand-deep-blue mb-4">Questions fréquentes</h2>
          <p className="text-lg text-brand-text max-w-3xl mx-auto">
            Trouvez ici les réponses aux questions les plus couramment posées.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
            <FaqItem question="Comment se déroule la première séance ?">
                <p>La première séance est avant tout une rencontre. Elle nous permet de faire connaissance, d'explorer les raisons de votre consultation et de clarifier vos attentes. C'est un moment d'échange pour définir ensemble si et comment nous pouvons travailler, sans aucun engagement pour la suite.</p>
            </FaqItem>
            <FaqItem question="Quelle est la différence entre un psychologue et un psychiatre ?">
                <p>Un psychiatre est un médecin spécialisé en santé mentale, habilité à prescrire des médicaments. Un psychologue, titulaire d'un Master 2 en psychologie, se concentre sur l'écoute et la thérapie par la parole pour traiter la souffrance psychique. Nos approches sont souvent complémentaires.</p>
            </FaqItem>
            <FaqItem question="Les consultations sont-elles confidentielles ?">
                <p>Absolument. En tant que psychologue, je suis soumise au secret professionnel. Tout ce qui est dit en séance est strictement confidentiel, créant un espace de parole totalement sécurisé et bienveillant.</p>
            </FaqItem>
            <FaqItem question="Les séances sont-elles remboursées ?">
                <p>Les consultations chez un psychologue en libéral ne sont pas remboursées par la Sécurité Sociale. Cependant, de plus en plus de mutuelles proposent une prise en charge partielle ou totale. Je vous fournirai une facture sur demande pour que vous puissiez vous rapprocher de votre complémentaire santé.</p>
            </FaqItem>
            <FaqItem question="Combien de temps dure une thérapie ?">
                <p>La durée d'une thérapie est très variable et dépend de vos besoins, de vos objectifs et de votre rythme. L'accompagnement peut aller de quelques séances pour une problématique ciblée à un suivi plus long pour un travail en profondeur. Nous en discuterons ensemble et réévaluerons régulièrement vos progrès.</p>
            </FaqItem>
        </div>
      </div>
    </section>
  );
};

export default Faq;
