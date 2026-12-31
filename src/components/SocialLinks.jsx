import { socials } from "../data/siteData";
import { SocialGlyph } from "./Icons";

export default function SocialLinks({ className = "" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          aria-label={social.label}
          className="social-link grid h-8 w-8 place-items-center rounded-full text-[#9898a3] transition hover:bg-[#f4f4f7] hover:text-[#434354]"
        >
          <SocialGlyph name={social.icon} />
        </a>
      ))}
    </div>
  );
}
