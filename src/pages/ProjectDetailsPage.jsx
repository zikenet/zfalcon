import { Link, Navigate, useParams } from "react-router";
import { Arrow } from "../components/Icons";
import ProjectCover from "../components/ProjectCover";
import { projects } from "../data/siteData";

export default function ProjectDetailsPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) return <Navigate to="/projects" replace />;

  return (
    <>
      <section className="surface-card section-card">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#777783] transition hover:text-[#414150]"
        >
          <Arrow className="h-4 w-4 rotate-180" />
          Back to projects
        </Link>
        <p className="mt-8 text-sm font-medium text-[#92929e]">
          {project.category || "Web Design"}
        </p>
        <h1 className="mt-3 text-[36px] font-semibold leading-tight tracking-[-0.045em] text-[#414150]">
          {project.title}
        </h1>
      </section>

      <section className="surface-card section-card">
        <ProjectCover project={project} className="aspect-square" />
      </section>

      <section className="surface-card section-card">
        <h2 className="text-[24px] font-semibold tracking-[-0.03em] text-[#414150]">
          Project overview
        </h2>
        <p className="mt-4 text-[15px] leading-[1.8] text-[#898995]">
          {project.overview}
        </p>
      </section>

      {project.technologies?.length > 0 && (
        <section className="surface-card section-card">
          <h2 className="text-[24px] font-semibold tracking-[-0.03em] text-[#414150]">
            Tech Stack
          </h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-md bg-[#f5f5f7] px-3 py-2 text-[13px] font-medium text-[#686875]"
              >
                {technology}
              </span>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
