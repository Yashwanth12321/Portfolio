import { ChevronRight } from "lucide-react";
import Image from "next/image";
import { useId } from "react";

import type { Experience } from "@/data/experience";

interface ExperienceCardProps {
  experience: Experience;
  isOpen: boolean;
  onToggle: () => void;
}

export function ExperienceCard({ experience, isOpen, onToggle }: ExperienceCardProps) {
  const { title, company, logo, startDate, endDate, description } = experience;
  const detailsId = useId();

  return (
    <div
      onClick={onToggle}
      className=" flex flex-row space-x-2 md:space-x-4   mb-4 mt-4 border border-zinc-800 rounded-md p-3 md:p-6 hover:scale-105 transition-all   "
    >
      <div className="flex items-center">
        <Image
          src={logo}
          alt={company}
          width={45}
          height={45}
          className="min-w-[45px] min-h-[45px] w-[45px] h-[45px] rounded-full"
        />
      </div>

      <div className="flex flex-col ">
        <div className="flex flex-row  justify-between w-full ">
          <div className="w-full">
            <div className="flex flex-row  justify-between ">
              <h2 className="font-bold underline hover:no-underline  sm:text-md md:text-lg lg:text-lg ">
                {company}
              </h2>
              <h3 className="text-[11px] sm:text-[11px] md:text-lg lg:text-sm text-gray-400">
                {startDate} - {endDate}
              </h3>
            </div>
            <p className="text-[14px] sm:text-[14px] md:text-lg lg:text-sm text-gray-400">
              {title}
            </p>
          </div>
          {/* Keyboard and screen reader control. Its click bubbles to the card's
              onClick, so it must not have a handler of its own. */}
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={detailsId}
            aria-label={`${company} details`}
            className="flex min-w-0 self-start"
          >
            <ChevronRight
              className={`transition-transform duration-300 ${isOpen ? "rotate-90" : "rotate-0"}`}
            />
          </button>
        </div>

        <div
          id={detailsId}
          aria-hidden={!isOpen}
          className={`transition-all duration-700 ease-in-out overflow-hidden ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="text-sm list-disc text-zinc-600 ml-4 mt-2">
            {description.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
