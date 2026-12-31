import TextLink from "./TextLink";

export default function SectionHeading({ title, linkLabel, href }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="text-[28px] font-semibold leading-tight tracking-[-0.035em] text-[#414150]">
        {title}
      </h2>
      <TextLink href={href} className="shrink-0">
        {linkLabel}
      </TextLink>
    </div>
  );
}
