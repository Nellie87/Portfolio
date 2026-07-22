const experience = [
  {
    role: "Software Engineer Intern",
    company: "Craft Silicon",
    period: "Jan – Mar 2025",
    bullets: [
      "PHP web app development",
      "System log analysis & troubleshooting",
      "Technical documentation",
    ],
  },
];

const education = [
  {
    degree: "Interactive Design",
    school: "Tallinn University",
    period: "Feb – May 2026",
    note: "UI/UX specialisation",
  },
  {
    degree: "BSc Informatics & CS",
    school: "Strathmore University",
    period: "2022 – 2026",
    note: "GPA: A — First Class Honours",
  },
];

const certifications = [
  "Cybersecurity – IBM",
  "Hack The Box",
  "Microsoft Copilot AI",
  "Safaricom Architecture",
];

export default function Experience() {
  return (
    <section id="experience" className="journal-page h-full">
      <div>
        <span className="journal-label">Background</span>
        <h2 className="journal-title mt-0.5">Experience &amp; Education</h2>
      </div>

      {/* Work */}
      <div>
        <h3 className="font-display text-base font-semibold text-[var(--ink)] mb-2 flex items-center gap-1.5">
          <span>💼</span> Work
        </h3>
        {experience.map((exp) => (
          <div key={exp.company} className="journal-card journal-card--accent journal-card--tilted-left relative card-lift mb-2">
            <div className="journal-tape" />
            <div className="flex justify-between items-start gap-2 mb-1">
              <div>
                <p className="font-display text-base font-semibold leading-tight">{exp.role}</p>
                <p className="text-sm text-[var(--accent-dark)]">{exp.company}</p>
              </div>
              <span className="journal-sticker text-xs shrink-0">{exp.period}</span>
            </div>
            <ul className="space-y-0.5">
              {exp.bullets.map((b) => (
                <li key={b} className="text-sm text-[var(--ink-light)] flex gap-1.5">
                  <span className="text-[var(--accent)]">–</span>{b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Education */}
      <div>
        <h3 className="font-display text-base font-semibold text-[var(--ink)] mb-2 flex items-center gap-1.5">
          <span>🎓</span> Education
        </h3>
        <div className="space-y-2">
          {education.map((edu, i) => (
            <div
              key={edu.school}
              className={`journal-card card-lift ${i % 2 === 0 ? "journal-card--tilted-right" : "journal-card--tilted-left"}`}
            >
              <div className="flex justify-between items-start gap-2">
                <div>
                  <p className="font-display text-base font-semibold leading-tight">{edu.degree}</p>
                  <p className="text-sm text-[var(--accent-dark)]">{edu.school}</p>
                </div>
                <span className="journal-sticker journal-sticker--sage text-xs shrink-0">{edu.period}</span>
              </div>
              <p className="text-sm text-[var(--ink-muted)] mt-1">{edu.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Certs */}
      <div>
        <h3 className="font-display text-base font-semibold text-[var(--ink)] mb-1.5 flex items-center gap-1.5">
          <span>🏅</span> Certifications
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {certifications.map((c) => (
            <span key={c} className="journal-sticker text-xs">{c}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
