import { Link } from "react-router";
import { Arrow } from "./Icons";
import SocialLinks from "./SocialLinks";

export default function ContactFooter() {
  return (
    <footer id="contact" className="surface-card footer-card scroll-mt-8">
      <h2 className="text-center text-[28px] font-semibold leading-[1.55] tracking-[-0.035em] text-[#414150]">
        Have a<br />
        Project Idea?
      </h2>
      <Link
        to="/contact"
        className="primary-button mt-7 inline-flex items-center gap-2 rounded-full bg-[#414150] px-6 py-3 text-[16px] font-medium text-white transition hover:bg-[#2d2d3b]"
      >
        Let's Connect <Arrow />
      </Link>
      <SocialLinks className="footer-socials mt-7" />
      <p className="mt-7 text-center text-[12px] text-[#92929e]">
        © Copyright 2023. All rights Reserved.
      </p>
      <p className="mt-2 flex flex-wrap items-center justify-center gap-x-1.5 text-[12px] text-[#92929e]">
        Made by{" "}
        <a
          className="font-semibold underline"
          href="https://uihub.design"
          target="_blank"
          rel="noreferrer"
        >
          UIhub.design
        </a>{" "}
        in{" "}
        <a
          className="font-semibold underline"
          href="https://www.framer.com"
          target="_blank"
          rel="noreferrer"
        >
          Framer
        </a>
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] text-[#82828e]">
        <Link className="underline" to="/licensing">
          Licensing
        </Link>
        <Link className="underline" to="/404">
          404
        </Link>
        <Link className="underline" to="/legal/privacy-policy">
          Privacy Policy
        </Link>
        <Link className="underline" to="/legal/cookie-policy">
          Cookie Policy
        </Link>
      </div>
    </footer>
  );
}
