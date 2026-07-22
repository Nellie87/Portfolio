const projects = [
  {
    title: "Cries Classifier",
    desc: "ML model distinguishing cry sounds for deaf & hard-of-hearing parents.",
    tags: ["Python", "ML", "Accessibility"],
    emoji: "👶",
    github: "#",
  },
  {
    title: "Sign Language Classifier",
    desc: "ASL hand gesture classification with TensorFlow.",
    tags: ["Python", "TensorFlow"],
    emoji: "🤟",
    github: "#",
  },
  {
    title: "Hotel Booking",
    desc: "Full hotel site — rooms & conference hall bookings.",
    tags: ["Next.js", "Laravel"],
    emoji: "🏨",
    github: "#",
  },
  {
    title: "Diabetrack",
    desc: "Diabetes logging, analytics & doctor appointments.",
    tags: ["React", "Health Tech"],
    emoji: "💉",
    github: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="journal-page h-full">
      <div>
        <span className="journal-label">My Work</span>
        <h2 className="journal-title mt-0.5">Featured Projects</h2>
        <p className="journal-subtitle mt-0.5">
          ML, full-stack &amp; accessibility-first design.
        </p>
      </div>

      <div className="space-y-2.5">
        {projects.map((p, i) => (
          <div
            key={p.title}
            className={`journal-card relative card-lift ${i % 2 === 0 ? "journal-card--tilted-left" : "journal-card--tilted-right"}`}
          >
            <div className="flex items-start gap-2.5">
              <div
                className="w-10 h-10 flex items-center justify-center rounded-sm shrink-0 text-xl"
                style={{ background: "var(--paper-warm)", border: "1px solid var(--border)" }}
              >
                {p.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-1">
                  <h3 className="font-display text-base font-semibold leading-tight">{p.title}</h3>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--ink-muted)] hover:text-[var(--accent-dark)] text-xs shrink-0"
                    aria-label={`GitHub: ${p.title}`}
                  >
                    ↗
                  </a>
                </div>
                <p className="text-sm text-[var(--ink-muted)] leading-snug mt-0.5">{p.desc}</p>
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="journal-sticker journal-sticker--sage text-xs">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
