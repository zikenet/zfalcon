import { PinIcon } from "./Icons";
import SkillsTicker from "./SkillsTicker";
import SocialLinks from "./SocialLinks";
import TextLink from "./TextLink";

export default function ProfileHero({ about = false }) {
  return (
    <section
      id={about ? undefined : "home"}
      className="surface-card hero-card scroll-mt-8"
    >
      <div className="hero-content flex gap-6">
        <img
          className={`hero-photo h-50 w-50 shrink-0 rounded-lg ${about ? "object-cover" : "hero-logo object-contain p-3"}`}
          src={about ? "/assets/portrait.jpg" : "/assets/zfalcon-transparent.png"}
          alt={about ? "Portrait of Isaac" : "Zfalcon falcon mark"}
          width="200"
          height="200"
        />
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-3">
            <span className="availability inline-flex items-center gap-2 rounded-full bg-[#d9f8e5] px-3 py-1.5 text-[13px] font-medium text-[#397a54]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#34a568]" />
              Available for work
            </span>
            <SocialLinks className="hero-socials" />
          </div>
          <div className="hero-copy">
            <h1 className="text-[36px] font-semibold leading-[1.15] tracking-[-0.045em] text-[#414150]">
              {about ? "Get to Know Me" : "Hi there! I'm Isaac!"}
            </h1>
            <p className="mt-4 max-w-102.5 text-[16px] leading-[1.75] text-[#898995]">
              {about
                ? "I’m Isaac, a full-stack developer building scalable applications and thoughtful digital experiences."
                : "I'm a freelancer and a full-stack developer with a passion for building digital services."}
            </p>
          </div>
          {about ? (
            <p className="flex items-center gap-2 text-sm text-[#8d8d99]">
              <PinIcon />
              Addis Ababa, Ethiopia
            </p>
          ) : (
            <div className="hero-bottom flex items-center justify-between gap-4">
              <p className="flex items-center gap-2 text-sm text-[#8d8d99]">
                <PinIcon />
                Addis Ababa, Ethiopia
              </p>
              <TextLink href="/about">More about Me</TextLink>
            </div>
          )}
        </div>
      </div>
      <SkillsTicker />
    </section>
  );
}
