"use client";

import React from "react";
import { Timeline } from "@/components/ui/timeline";

export function ProcessSection() {
  const timelineData = [
  {
    title: "01",
    date: "Analyse",
    content: (
      <div className="space-y-4">
        <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
          Comprendre vos besoins
        </h4>
        <p className="font-nohemi text-base text-white/60 max-w-lg">
          Chaque projet commence par une écoute attentive. J'analyse vos objectifs, 
          vos contraintes d'espace et vos aspirations pour bâtir une stratégie 
          solide garantissant la réussite de votre projet.
        </p>
        <ul className="space-y-2 font-nohemi text-sm text-white/50">
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Étude de faisabilité</li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Analyse du site/espace</li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Programmation spatiale</li>
        </ul>
      </div>
    ),
  },
  {
    title: "02",
    date: "Conception",
    content: (
      <div className="space-y-4">
        <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
          Donner vie à vos idées
        </h4>
        <p className="font-nohemi text-base text-white/60 max-w-lg">
          Grâce à une approche alliant esthétique contemporaine et rigueur structurelle, 
          je conçois des plans et des rendus 3D qui équilibrent élégance et praticité.
        </p>
        <ul className="space-y-2 font-nohemi text-sm text-white/50">
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Esquisses & Modélisation 3D</li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Dossier de conception</li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Sélection des matériaux</li>
        </ul>
      </div>
    ),
  },
  {
    title: "03",
    date: "Planification",
    content: (
      <div className="space-y-4">
        <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
          La précision par le management
        </h4>
        <p className="font-nohemi text-base text-white/60 max-w-lg">
          Grâce à ma formation en management, je structure chaque étape pour 
          optimiser les coûts, les délais et la qualité d'exécution, de la 
          planification à la mise en œuvre.
        </p>
        <ul className="space-y-2 font-nohemi text-sm text-white/50">
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Gestion budgétaire</li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Planification du chantier</li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Coordination des intervenants</li>
        </ul>
      </div>
    ),
  },
  {
    title: "04",
    date: "Réalisation",
    content: (
      <div className="space-y-4">
        <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
          Livrer l'excellence
        </h4>
        <p className="font-nohemi text-base text-white/60 max-w-lg">
          La phase finale est le passage de la théorie à la réalité. J'assure 
          un suivi rigoureux de l'exécution pour garantir que le résultat final 
          soit conforme à la vision initiale.
        </p>
        <ul className="space-y-2 font-nohemi text-sm text-white/50">
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Suivi de chantier</li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Contrôle de qualité</li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Réception des travaux</li>
        </ul>
      </div>
    ),
  },
];

  return (
    <section
      id="process"
      className="relative min-h-screen w-full py-32 md:py-48 bg-black"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-blue/[0.02] to-transparent" />

      <div className="swiss-container relative z-10">
        {/* Section header */}
        <div className="mb-16 md:mb-24 max-w-7xl mx-auto px-4 md:px-8 lg:px-10">
          <div>
			  <span className="font-nohemi text-xs font-medium uppercase tracking-[0.3em] text-white/40 block mb-4">
				Méthodologie
			  </span>
			  <h2 className="font-harmond text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
				Mon Processus
			  </h2>
			  <p className="font-nohemi text-lg text-white/50 max-w-xl">
				Une approche architecturale rigoureuse, combinée à une vision managériale 
				optimisée, pour transformer vos idées en espaces durables et d'exception.
			  </p>
		  </div>
        </div>

        {/* Timeline */}
        <Timeline data={timelineData} />
      </div>
    </section>
  );
}
