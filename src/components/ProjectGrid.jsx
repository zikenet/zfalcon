import { Link } from "react-router";
import ProjectCover from "./ProjectCover";
import { projects } from "../data/siteData";

export default function ProjectGrid({ items = projects }) {
  return (
    <div className="projects-grid mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
      {items.map((project) => (
        <Link
          key={project.title}
          to={project.href}
          className="project-card block rounded-lg p-0 transition hover:-translate-y-0.5"
        >
          <ProjectCover project={project} className="aspect-square" />
          <div className="px-3 pb-4 pt-5">
            <p className="text-sm text-[#9c9ca7]">
              {project.category || "Web Design"}
            </p>
            <h3 className="mt-4 text-[16px] font-medium leading-[1.45] text-[#484854]">
              {project.title}
            </h3>
          </div>
        </Link>
      ))}
    </div>
  );
}
