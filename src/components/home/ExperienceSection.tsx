"use client";

import { useState } from "react";

import { ExperienceCard } from "@/components/home/ExperienceCard";
import { experiences } from "@/data/experience";

export function ExperienceSection() {
  // Only one card is open at a time.
  const [openCompany, setOpenCompany] = useState<string | null>(null);

  const toggle = (company: string) =>
    setOpenCompany((current) => (current === company ? null : company));

  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-col items-center">
        <h1 className="text-3xl font-bold"> Work experience</h1>
      </div>
      <div className="w-full ">
        {experiences.map((experience) => (
          <ExperienceCard
            key={experience.company}
            experience={experience}
            isOpen={openCompany === experience.company}
            onToggle={() => toggle(experience.company)}
          />
        ))}
      </div>
    </div>
  );
}
