import React, { useState } from 'react';
import { CheckCircleIcon, ArrowRightIcon } from './Icons';

const TCCDiagram: React.FC = () => (
    <div className="my-8 p-6 bg-brand-light-gray rounded-lg text-center">
        <h4 className="font-semibold text-brand-deep-blue mb-4">Le modèle cognitivo-comportemental</h4>
        <div className="flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0 md:space-x-2 text-sm">
            <div className="p-3 bg-white rounded-lg shadow-sm">Situation</div>
            <ArrowRightIcon className="w-6 h-6 text-brand-soft-rose transform md:rotate-0 rotate-90" />
            <div className="p-3 bg-white rounded-lg shadow-sm">Pensées</div>
            <ArrowRightIcon className="w-6 h-6 text-brand-soft-rose transform md:rotate-0 rotate-90" />
            <div className="p-3 bg-white rounded-lg shadow-sm">Émotions</div>
            <ArrowRightIcon className="w-6 h-6 text-brand-soft-rose transform md:rotate-0 rotate-90" />
            <div className="p-3 bg-white rounded-lg shadow-sm">Comportements</div>
        </div>
        <p className="mt-4 text-xs text-brand-text">Ce modèle explique comment nos pensées, émotions et comportements sont interconnectés.</p>
    </div>
);

const Treatments: React.FC = () => {
  const [activeTab, setActiveTab] = useState('tcc');

  const tabs = [
    { id: 'tcc', label: 'TCC' },
    { id: 'icv', label: 'ICV' },
    { id: 'bilans', label: 'Bilans Neuropsychologiques' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'tcc':
        return (
          <div className="animate-fade-in">
            <h3 className="text-2xl font-semibold text-brand-deep-blue mb-4">Thérapies Comportementales et Cognitives (TCC) à Paris 17</h3>
            <p className="mb-4">Les TCC sont des approches thérapeutiques validées scientifiquement, centrées sur l’identification et la modification des pensées, émotions et comportements qui sont sources de souffrances.</p>
            <p className="mb-6">En séance, le thérapeute est interactif et collaboratif, centrant la prise en charge sur les objectifs définis avec vous. Des exercices concrets et adaptés vous seront proposés pour atteindre ces objectifs.</p>
            
            <h4 className="font-semibold text-brand-deep-blue mt-6 mb-3">Pour quels troubles ?</h4>
            <ul className="space-y-2">
              <li className="flex"><CheckCircleIcon className="w-5 h-5 mr-3 text-brand-soft-rose flex-shrink-0 mt-1" />Troubles anxieux (anxiété généralisée, phobies, attaques de panique...).</li>
              <li className="flex"><CheckCircleIcon className="w-5 h-5 mr-3 text-brand-soft-rose flex-shrink-0 mt-1" />Trouble obsessionnel-compulsif (TOC).</li>
              <li className="flex"><CheckCircleIcon className="w-5 h-5 mr-3 text-brand-soft-rose flex-shrink-0 mt-1" />Troubles de l’humeur (dépression, trouble bipolaire).</li>
              <li className="flex"><CheckCircleIcon className="w-5 h-5 mr-3 text-brand-soft-rose flex-shrink-0 mt-1" />Gestion des émotions et de l'estime de soi.</li>
              <li className="flex"><CheckCircleIcon className="w-5 h-5 mr-3 text-brand-soft-rose flex-shrink-0 mt-1" />Stress post-traumatique.</li>
              <li className="flex"><CheckCircleIcon className="w-5 h-5 mr-3 text-brand-soft-rose flex-shrink-0 mt-1" />Troubles liés au neurodéveloppement (TDAH, TSA, etc.).</li>
            </ul>

            <TCCDiagram />

            <h4 className="font-semibold text-brand-deep-blue mt-6 mb-3">Comment se déroule une thérapie TCC ?</h4>
            <ol className="list-decimal list-inside space-y-3">
                <li><span className="font-semibold">Évaluation initiale :</span> compréhension de la difficulté, de l’histoire de vie, du contexte actuel.</li>
                <li><span className="font-semibold">Projet thérapeutique :</span> établissement d’un projet personnalisé avec des objectifs clairs.</li>
                <li><span className="font-semibold">Mise en place d’outils :</span> modification des pensées automatiques, des schémas dysfonctionnels et des comportements d’évitement.</li>
                <li><span className="font-semibold">Exercices pratiques :</span> des exercices entre les séances sont proposés pour ancrer le changement.</li>
            </ol>
            <p className="mt-4 italic">Les TCC ne se contentent pas d’explorer le « pourquoi » mais s’attachent surtout au « comment changer » ici et maintenant.</p>
          </div>
        );
      case 'icv':
        return (
          <div className="animate-fade-in">
            <h3 className="text-2xl font-semibold text-brand-deep-blue mb-4">Intégration du Cycle de la Vie (ICV)</h3>
            <p className="mb-4">L’ICV est une méthode de psychothérapie douce et profonde qui vise à réparer les blessures émotionnelles en renforçant le sentiment de continuité de soi dans le temps.</p>
            <p className="mb-6">Elle s’appuie sur le fait que certaines expériences passées, notamment les traumatismes ou carences affectives, ne sont pas intégrées correctement par le cerveau. La thérapie ICV repose sur la lecture de la Ligne du Temps, une liste chronologique de vos souvenirs, pour permettre au cerveau de prendre conscience que le passé est terminé et de s'ancrer dans le présent.</p>

            <h4 className="font-semibold text-brand-deep-blue mt-6 mb-3">Pour qui ?</h4>
             <ul className="space-y-2">
              <li className="flex"><CheckCircleIcon className="w-5 h-5 mr-3 text-brand-soft-rose flex-shrink-0 mt-1" />Traumatismes (récents ou anciens, uniques ou répétés).</li>
              <li className="flex"><CheckCircleIcon className="w-5 h-5 mr-3 text-brand-soft-rose flex-shrink-0 mt-1" />Troubles de l’attachement.</li>
              <li className="flex"><CheckCircleIcon className="w-5 h-5 mr-3 text-brand-soft-rose flex-shrink-0 mt-1" />Événements de vie difficiles (deuil, abandon, séparation…).</li>
              <li className="flex"><CheckCircleIcon className="w-5 h-5 mr-3 text-brand-soft-rose flex-shrink-0 mt-1" />Anxiété, dépression, gestion émotionnelle.</li>
            </ul>

            <h4 className="font-semibold text-brand-deep-blue mt-6 mb-3">Pourquoi choisir l'ICV ?</h4>
             <ul className="space-y-2">
              <li className="flex"><CheckCircleIcon className="w-5 h-5 mr-3 text-brand-soft-rose flex-shrink-0 mt-1" />Approche non-intrusive, douce et efficace.</li>
              <li className="flex"><CheckCircleIcon className="w-5 h-5 mr-3 text-brand-soft-rose flex-shrink-0 mt-1" />Renforce l’identité et la stabilité émotionnelle.</li>
              <li className="flex"><CheckCircleIcon className="w-5 h-5 mr-3 text-brand-soft-rose flex-shrink-0 mt-1" />Favorise une intégration durable du passé dans le présent.</li>
            </ul>
          </div>
        );
      case 'bilans':
        return (
            <div className="animate-fade-in">
            <h3 className="text-2xl font-semibold text-brand-deep-blue mb-4">Bilans Neuropsychologiques (dès 16 ans)</h3>
            <p className="mb-6">Un bilan neuropsychologique est une évaluation spécialisée qui analyse le fonctionnement cognitif à l’aide de tests standardisés pour mieux comprendre les forces et les fragilités dans des domaines comme l'attention, la mémoire ou le raisonnement (QI).</p>
            
            <h4 className="font-semibold text-brand-deep-blue mt-6 mb-3">Quand réaliser un bilan ?</h4>
            <ul className="space-y-2">
                <li className="flex"><CheckCircleIcon className="w-5 h-5 mr-3 text-brand-soft-rose flex-shrink-0 mt-1" />Suspicion de TDAH ou de Haut Potentiel Intellectuel (HPI).</li>
                <li className="flex"><CheckCircleIcon className="w-5 h-5 mr-3 text-brand-soft-rose flex-shrink-0 mt-1" />Difficultés scolaires ou professionnelles inexpliquées.</li>
                <li className="flex"><CheckCircleIcon className="w-5 h-5 mr-3 text-brand-soft-rose flex-shrink-0 mt-1" />Besoin de préconisation d’aménagements.</li>
            </ul>

            <h4 className="font-semibold text-brand-deep-blue mt-6 mb-3">Déroulement</h4>
            <ol className="list-decimal list-inside space-y-3">
                <li><span className="font-semibold">Entretien initial (45min) :</span> analyse de la demande et de votre parcours.</li>
                <li><span className="font-semibold">Passation des tests (1h30-3h30) :</span> évaluation des différentes fonctions cognitives.</li>
                <li><span className="font-semibold">Analyse et rédaction :</span> interprétation des résultats et rédaction d'un compte-rendu détaillé.</li>
                <li><span className="font-semibold">Restitution orale :</span> explication des résultats et des recommandations.</li>
            </ol>

            <div className="mt-8 p-6 bg-brand-light-gray rounded-lg">
                <h4 className="font-semibold text-brand-deep-blue mb-3">Focus : Évaluation du TDAH</h4>
                <p>Le Trouble Déficitaire de l’Attention avec ou sans Hyperactivité (TDAH) est un trouble neurodéveloppemental. L'évaluation neuropsychologique est pertinente pour objectiver les difficultés attentionnelles et comprendre leurs répercussions. L'évaluation complète inclut un entretien clinique, des questionnaires, et une évaluation des fonctions attentionnelles et exécutives.</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="approches" className="py-20 bg-brand-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-brand-deep-blue mb-4">Prises en charge proposées</h2>
          <p className="text-lg text-brand-text max-w-3xl mx-auto">
            Découvrez les approches thérapeutiques que je propose pour vous accompagner de manière personnalisée.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="flex border-b border-gray-200 mb-8 justify-center flex-wrap">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 sm:px-4 py-3 text-sm md:text-base font-medium transition-colors duration-300 focus:outline-none -mb-px
                  ${activeTab === tab.id 
                    ? 'border-b-2 border-brand-soft-rose text-brand-deep-blue' 
                    : 'text-gray-500 hover:text-brand-deep-blue border-b-2 border-transparent'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg text-brand-text leading-relaxed">
            {renderContent()}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Treatments;