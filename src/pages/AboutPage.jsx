import ProfileHero from "../components/ProfileHero";
import TimelineSection from "../components/TimelineSection";
import { education, experience } from "../data/siteData";

function AboutIntro() {
  return (
    <section className="surface-card section-card">
      <p className="max-w-175 text-[16px] leading-[1.85] text-[#858591]">
        I specialize in creating web applications that work well and feel easy to use. My journey in
        development began with a fascination for the ever-evolving world of technology and design.
        Over the years, I’ve developed a flexible full-stack skill set to turn complex ideas into
        reliable, user-friendly products.
      </p>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <ProfileHero about />
      <AboutIntro />
      <TimelineSection title="Education" items={education} />
      <TimelineSection title="Experience" items={experience} />
    </>
  );
}
