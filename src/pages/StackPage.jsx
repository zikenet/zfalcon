import { stackGroups } from "../data/siteData";

export default function StackPage() {
  return (
    <>
      <section className="surface-card section-card">
        <p className="text-sm font-medium text-[#92929e]">What I work with</p>
        <h1 className="mt-3 text-[36px] font-semibold leading-tight tracking-[-0.045em] text-[#414150]">
          My Stack
        </h1>
        <p className="mt-4 max-w-162.5 text-[16px] leading-[1.8] text-[#898995]">
          A practical toolkit for building complete digital products, from
          responsive frontend experiences to backend services and mobile apps.
        </p>
      </section>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {stackGroups.map((group) => (
          <section
            key={group.category}
            className="surface-card section-card flex min-h-62.5 flex-col"
          >
            <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-[#414150]">
              {group.category}
            </h2>
            <p className="mt-3 min-h-12 text-[14px] leading-[1.7] text-[#92929e]">
              {group.description}
            </p>
            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-[#f5f5f7] px-3 py-2 text-[13px] font-medium text-[#686875]"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
