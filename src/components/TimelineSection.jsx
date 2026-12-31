export default function TimelineSection({ title, items }) {
  return (
    <section className="surface-card section-card">
      <h2 className="text-[28px] font-semibold leading-tight tracking-[-0.035em] text-[#414150]">
        {title}
      </h2>
      <div className="timeline-list mt-6 divide-y">
        {items.map((item) => (
          <article
            key={item.title}
            className="flex flex-col items-start justify-between gap-2 py-5 first:pt-0 last:pb-0 md:flex-row md:items-start md:gap-5"
          >
            <div className="min-w-0 flex-1">
              <h3 className="text-[15px] font-medium leading-normal text-[#4b4b58]">
                {item.title}
              </h3>
              {item.bullets && (
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[13px] leading-[1.7] text-[#898995] marker:text-[#b5b5bf]">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
            <p className="text-[13px] leading-normal text-[#9999a4] md:shrink-0 md:text-right">
              {item.detail}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
