import { skills } from "../data/siteData";

export default function SkillsTicker() {
  const line = [...skills, ...skills];
  return (
    <div
      className="skills-window overflow-hidden pt-1"
      aria-label={skills.join(", ")}
    >
      <div
        className="skills-track flex w-max items-center gap-5"
        aria-hidden="true"
      >
        {line.map((skill, index) => (
          <span
            key={`${skill}-${index}`}
            className="flex items-center gap-5 whitespace-nowrap text-sm font-medium text-[#50505d]"
          >
            <span className="text-[17px] font-normal text-[#aaaab4]">✦</span>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
