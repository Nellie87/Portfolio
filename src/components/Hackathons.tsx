const hackathons = [
  {
    name: "Digital Explorers",
    emoji: "🗂️",
    result: "Recruitment Win",
    desc: "Human-in-the-loop matching for duplicate data files. Selected as 1 of 20 Kenyans for a 4-month internship in Estonia.",
    featured: true,
  },
  {
    name: "Hack4PWD",
    emoji: "🏆",
    result: "Award-Winning",
    desc: "Text-to-speech & speech-to-text app built for inclusivity and accessibility.",
    featured: true,
  },
  {
    name: "Impact Africa Network",
    emoji: "🧠",
    result: "Mental Health",
    desc: "Mental health buddy — journaling, advice & adaptive tone.",
    featured: false,
  },
];

export default function Hackathons() {
  return (
    <section id="hackathons" className="journal-page h-full">
      <div>
        <span className="journal-label">Competitions</span>
        <h2 className="journal-title mt-0.5">Hackathons</h2>
        <p className="journal-subtitle mt-0.5">
          Building under pressure — shipping fast, making impact.
        </p>
      </div>

      <div className="space-y-2.5">
        {hackathons.map((h, i) => (
          <div
            key={h.name}
            className={`journal-card relative card-lift ${
              h.featured ? "journal-card--accent" : "journal-card--sage"
            } ${i % 2 === 0 ? "journal-card--tilted-right" : "journal-card--tilted-left"}`}
          >
            {h.featured && <div className="journal-tape" />}
            <div className="flex items-center justify-between mb-1">
              <span className="text-xl">{h.emoji}</span>
              <span className="journal-sticker text-xs">{h.result}</span>
            </div>
            <h3 className="font-display text-base font-semibold">{h.name}</h3>
            <p className="text-sm text-[var(--ink-light)] leading-snug mt-0.5">{h.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
