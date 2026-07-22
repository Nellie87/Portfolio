const skills = [
  { label: "Next.js / React", pct: 88 },
  { label: "Python / ML",     pct: 82 },
  { label: "PHP / Laravel",   pct: 80 },
  { label: "UI/UX Design",    pct: 75 },
  { label: "Supabase / SQL",  pct: 72 },
];

const services = [
  { icon: "⚡", title: "Full-Stack", desc: "Next.js, React & Laravel" },
  { icon: "🧠", title: "ML",         desc: "Classification & NLP" },
  { icon: "🎨", title: "UI/UX",      desc: "Accessible interfaces" },
  { icon: "🔐", title: "Security",   desc: "IBM-certified" },
];

export default function About() {
  return (
    <section id="about" className="journal-page h-full">
      <div>
        <span className="journal-label">About Me</span>
        <h2 className="journal-title mt-0.5">Creative Code &amp; Design</h2>
        <p className="journal-subtitle mt-1">
          3+ years at the intersection of code and creativity — building products
          that are fast, beautiful, and useful.
        </p>
      </div>

      {/* Skills */}
      <div>
        <h3 className="font-display text-lg font-semibold text-[var(--ink)] mb-2">Skills</h3>
        <div className="space-y-2">
          {skills.map(({ label, pct }) => (
            <div key={label}>
              <div className="flex justify-between text-sm mb-0.5">
                <span>{label}</span>
                <span className="text-[var(--accent-dark)]">{pct}%</span>
              </div>
              <div className="journal-skill-bar">
                <div className="journal-skill-fill skill-bar" style={{ width: `${pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="journal-divider" />

      {/* Services as sticky notes */}
      <div className="grid grid-cols-2 gap-2">
        {services.map(({ icon, title, desc }, i) => (
          <div
            key={title}
            className={`journal-card card-lift ${i % 2 === 0 ? "journal-card--tilted-left" : "journal-card--tilted-right"}`}
          >
            <span className="text-lg">{icon}</span>
            <p className="font-display text-base font-semibold leading-tight mt-0.5">{title}</p>
            <p className="text-sm text-[var(--ink-muted)] leading-snug">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
