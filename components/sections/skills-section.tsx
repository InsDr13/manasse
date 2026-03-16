"use client";

import React, { memo } from "react";
import { cn } from "@/lib/utils";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import {
  IconCode,
  IconPalette,
  IconDeviceLaptop,
  IconRocket,
  IconBrandThreejs,
  IconApiApp,
} from "@tabler/icons-react";

import { 
  Building2,          // Pour la Conception Architecturale
  Palette,            // Pour le Design d'Espaces
  Settings,           // Pour la Gestion de Projet
  DraftingCompass,    // Pour les Techniques de Construction
  Users,              // Pour la Coordination
  CheckCheck          // Pour le Contrôle Qualité
} from 'lucide-react';

interface SkillCardProps {
  area?: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

// Skill card with glowing border gradient effect
const SkillCard = memo(function SkillCard({
  area,
  icon,
  title,
  description,
}: SkillCardProps) {
  return (
    <li className={cn("min-h-[14rem] list-none", area)}>
      <div className="relative h-full rounded-2xl border border-white/10 p-2 md:rounded-3xl md:p-3 bg-black-50">
        {/* Glowing border gradient effect */}
        <GlowingEffect
          spread={40}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
          borderWidth={2}
        />
        
        <div
          className={cn(
            "relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl p-6 md:p-8",
            "bg-gradient-to-br from-white/[0.03] to-transparent"
          )}
        >
          <div className="relative flex flex-1 flex-col justify-between gap-4">
            {/* Icon */}
            <div className="w-fit rounded-xl border border-white/10 bg-white/5 p-3">
              {icon}
            </div>

            {/* Content */}
            <div className="space-y-3">
              <h3 className="font-harmond text-xl md:text-2xl font-bold text-white">
                {title}
              </h3>
              <p className="font-nohemi text-sm md:text-base text-white/50">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
});

export function SkillsSection() {
  const skills = [
  {
    area: "md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]",
    icon: <Building2 className="h-6 w-6 text-accent-blue" />,
    title: "Conception Architecturale",
    description:
      "Conception détaillée de plans, modélisation 3D et aménagement intérieur et extérieur.",
  },
  {
    area: "md:[grid-area:1/7/2/13] xl:[grid-area:2/1/3/5]",
    icon: <Palette className="h-6 w-6 text-accent-blue" />,
    title: "Design d'Espaces",
    description:
      "Création d'espaces de vie, cuisines sur mesure et bureaux inspirants alliant esthétique et confort.",
  },
  {
    area: "md:[grid-area:2/1/3/7] xl:[grid-area:1/5/3/8]",
    icon: <Settings className="h-6 w-6 text-accent-blue" />,
    title: "Gestion de Projet",
    description:
      "Expertise en planification, gestion budgétaire et suivi rigoureux de chantier (Formation BYU-Idaho).",
  },
  {
    area: "md:[grid-area:2/7/3/13] xl:[grid-area:1/8/2/13]",
    icon: <DraftingCompass className="h-6 w-6 text-accent-blue" />,
    title: "Techniques de Construction",
    description:
      "Maîtrise des normes techniques et des matériaux pour garantir la pérennité de vos projets.",
  },
  {
    area: "md:[grid-area:3/1/4/7] xl:[grid-area:2/8/3/10]",
    icon: <Users className="h-6 w-6 text-accent-blue" />,
    title: "Coordination & Urbanisme",
    description: "Expertise acquise à l'ISAU pour une intégration urbaine harmonieuse et réfléchie.",
  },
  {
    area: "md:[grid-area:3/7/4/13] xl:[grid-area:2/10/3/13]",
    icon: <CheckCheck className="h-6 w-6 text-accent-blue" />,
    title: "Contrôle Qualité",
    description:
      "Supervision attentive pour assurer une livraison conforme à vos attentes et aux standards de qualité.",
  },
];

  return (
    <section
      id="skills"
      className="relative min-h-screen w-full py-32 md:py-48 bg-black"
    >
      <div className="swiss-container relative z-10">
        {/* Section header */}
        <div className="mb-16 md:mb-24">
		  <div>
			<span className="font-nohemi text-xs font-medium uppercase tracking-[0.3em] text-white/40 block mb-4">
			  Expertises
			</span>
			<h2 className="font-harmond text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
			  Services & Savoir-faire
			</h2>
			<p className="font-nohemi text-lg text-white/50 max-w-xl">
			  Une expertise pluridisciplinaire, forgée entre la rigueur de l'architecture 
			  contemporaine et l'efficacité du management stratégique, pour concrétiser 
			  vos projets les plus ambitieux.
			</p>
		  </div>
		</div>

        {/* Skills grid */}
        <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-3 lg:gap-4 xl:max-h-[36rem] xl:grid-rows-2">
          {skills.map((skill) => (
            <SkillCard
              key={skill.title}
              area={skill.area}
              icon={skill.icon}
              title={skill.title}
              description={skill.description}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
