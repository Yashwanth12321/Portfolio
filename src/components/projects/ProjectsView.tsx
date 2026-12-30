import * as motion from "motion/react-client";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { BlurReveal } from "@/components/shared/BlurReveal";
import { GradientDivider } from "@/components/shared/GradientDivider";
import { projects, type Project } from "@/data/projects";

interface ProjectsViewProps {
  title: string;
  type: Project["type"];
}

/** Page body shared by /projects and /coolstuff. */
export function ProjectsView({ title, type }: ProjectsViewProps) {
  return (
    <div className="max-w-3xl mt-10 mx-auto px-4">
      <BlurReveal>
        <h1 className="text-2xl text-center font-bold sm:text-3xl md:text-4xl lg:text-5xl underline hover:no-underline pb-4">
          {title}
        </h1>
        <br />
        <GradientDivider />
        <br />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 mt-4">
          {projects
            .filter((project) => project.type === type)
            .map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.5, ease: "easeOut" }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
        </div>
      </BlurReveal>
    </div>
  );
}
