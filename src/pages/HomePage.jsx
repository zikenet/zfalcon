import ContactFooter from "../components/ContactFooter";
import ProfileHero from "../components/ProfileHero";
import ProjectGrid from "../components/ProjectGrid";
import SectionHeading from "../components/SectionHeading";
import { stackItems } from "../data/siteData";

function StackPreview() {
  return (
    <section id="stack" className="surface-card section-card scroll-mt-8">
      <SectionHeading title="Stack" linkLabel="Full Stack" href="/stack" />
      <div className="stack-grid mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
        {stackItems.map((item) => (
          <article
            key={item.name}
            className="stack-card flex min-h-18 items-center gap-3 rounded-lg px-4 py-3"
          >
            <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#f5f5f7] text-[14px] font-semibold text-[#686875]">
              {item.mark}
            </span>
            <div className="min-w-0">
              <h3 className="text-[16px] font-semibold leading-tight text-[#4b4b58]">
                {item.name}
              </h3>
              <p className="mt-1 text-[12px] leading-tight text-[#a1a1ac]">
                {item.detail}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectsPreview() {
  return (
    <section id="projects" className="surface-card section-card scroll-mt-8">
      <SectionHeading
        title="Projects"
        linkLabel="All Projects"
        href="/projects"
      />
      <ProjectGrid />
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <ProfileHero />
      <StackPreview />
      <ProjectsPreview />
      <ContactFooter />
    </>
  );
}
