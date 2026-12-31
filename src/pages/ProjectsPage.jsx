import ProjectGrid from "../components/ProjectGrid";

export default function ProjectsPage() {
  return (
    <section className="surface-card section-card">
      <p className="text-sm font-medium text-[#92929e]">
        A few things I’ve made
      </p>
      <h1 className="mt-3 text-[36px] font-semibold leading-tight tracking-[-0.045em] text-[#414150]">
        Selected Projects
      </h1>
      <p className="mt-4 max-w-162.5 text-[16px] leading-[1.8] text-[#898995]">
        A collection of digital experiences and web projects, built with care
        for the details that make them useful and enjoyable.
      </p>
      <ProjectGrid />
    </section>
  );
}
