export default function ProjectCover({ project, className = "" }) {
  if (project.mockup === "phone" && project.image) {
    return (
      <div
        className={`flex w-full items-center justify-center overflow-hidden rounded-lg bg-[#f3ece4] ${className}`}
      >
        <div className="relative h-[92%] max-w-[58%] aspect-[9/19] rounded-[32px] border-[7px] border-[#17171c] bg-[#17171c] p-[3px] shadow-[0_20px_45px_rgba(34,27,21,0.28)]">
          <div className="relative h-full w-full overflow-hidden rounded-[25px] bg-[#fbf5f1]">
            <img
              className="h-full w-full object-cover object-top"
              src={project.image}
              alt={`${project.title} mobile app screen`}
            />
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-2 h-1.5 w-8 -translate-x-1/2 rounded-full bg-[#17171c]"
            />
          </div>
        </div>
      </div>
    );
  }

  if (project.image) {
    return (
      <img
        className={`w-full rounded-lg object-cover ${className}`}
        src={project.image}
        alt={`${project.title} preview`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`${project.title} project preview`}
      className={`quiz-project-cover relative isolate overflow-hidden rounded-lg bg-gradient-to-br from-[#1688a2] via-[#20879a] to-[#075363] p-5 text-white ${className}`}
    >
      <div className="absolute -right-8 -top-10 -z-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
      <div className="flex h-full flex-col justify-between">
        <div>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#1b1b1b] text-[21px] font-bold">Q</span>
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">UIFresh · Mobile App</p>
          <h2 className="mt-1 text-[clamp(25px,5vw,38px)] font-bold tracking-[-0.04em]">Quiz</h2>
          <p className="mt-2 max-w-[230px] text-[12px] leading-[1.6] text-white/85">
            An interactive learning experience built to challenge your intellect.
          </p>
        </div>
        <div className="grid max-w-[260px] grid-cols-2 gap-2">
          {["Sports · 50", "Chemistry · 30", "Math · 95", "History · 128"].map((topic) => (
            <span key={topic} className="rounded-lg border border-white/10 bg-[#344f55]/80 px-2.5 py-2 text-[10px] font-medium text-white/90 backdrop-blur-sm">
              {topic}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
