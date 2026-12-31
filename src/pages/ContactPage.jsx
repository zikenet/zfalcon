import { Arrow, SocialGlyph } from "../components/Icons";
import ContactForm from "../components/ContactForm";
import { socials } from "../data/siteData";

export default function ContactPage() {
  return (
    <>
      <section className="surface-card section-card">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#d9f8e5] px-3 py-1.5 text-[13px] font-medium text-[#397a54]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#34a568]" />
          Available for work
        </span>
        <h1 className="mt-5 text-[36px] font-semibold leading-tight tracking-[-0.045em] text-[#414150]">
          Let’s build something together.
        </h1>
        <p className="mt-4 max-w-162.5 text-[16px] leading-[1.8] text-[#898995]">
          Have a project in mind or want to connect? Reach out through one of my
          social profiles. I’m based in Addis Ababa, Ethiopia and open to new
          opportunities.
        </p>
      </section>
      <ContactForm />
      <section className="surface-card section-card">
        <h2 className="text-[24px] font-semibold tracking-[-0.03em] text-[#414150]">
          Find me online
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-21 items-center justify-between rounded-lg bg-[#fafafd] px-5 py-4 transition hover:bg-[#f4f4f7]"
            >
              <span className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#777783] shadow-sm">
                  <span className="social-link">
                    <SocialGlyph name={social.icon} />
                  </span>
                </span>
                <span className="text-[15px] font-medium text-[#4b4b58]">
                  {social.label}
                </span>
              </span>
              <Arrow className="h-4 w-4 -rotate-45 text-[#9999a4]" />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
