import { Badge } from "@/components/ui/badge";
import { skills } from "@/data/skills";

export function SkillsSection() {
  return (
    <>
      <div className="flex flex-col items-center">
        <h1 className="text-3xl">Skills</h1>
      </div>
      <div className="flex flex-row flex-wrap justify-start gap-2 rounded-md p-3 md:p-6">
        {skills.map(({ name }) => (
          <div key={name} className="flex flex-col items-center  md:space-x-4 lg:space-x-6 ">
            <Badge
              variant="secondary"
              className="hover:scale-105 transition-all"
              style={{ borderRadius: "5px" }}
            >
              {name}
            </Badge>
          </div>
        ))}
      </div>
    </>
  );
}
