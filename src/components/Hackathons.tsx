const hackathons = [
  {
    name: "Digital Explorers",
    emoji: "🗂️",
    result: "Recruitment Win",
    desc: "Designed and architected a human-in-the-loop matching system for duplicate data files. Selected as 1 of 20 Kenyans for a 4-month internship in Estonia.",
    highlight: true,
  },
  {
    name: "Hack4PWD",
    emoji: "🏆",
    result: "Award-Winning",
    desc: "Developed an award-winning app supporting text-to-speech and speech-to-text conversion, designed for inclusivity and accessibility.",
    highlight: true,
  },
  {
    name: "Impact Africa Network",
    emoji: "🧠",
    result: "Mental Health",
    desc: "Built a mental health assistant buddy that provides advice, helps users journal emotions, and adapts its tone based on user input.",
    highlight: false,
  },
];

export default function Hackathons() {
  return (
    <section id="hackathons" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest text-[#8b4fff] uppercase">
            Competitions
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black text-[#0f0a1e] mt-2">
            Hackathons
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            I love building under pressure — here are some competitions where I shipped fast and
            made an impact.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {hackathons.map((h) => (
            <div
              key={h.name}
              className={`relative rounded-2xl p-7 card-lift overflow-hidden ${
                h.highlight
                  ? "bg-gradient-to-br from-[#8b4fff] to-[#5718ba] text-white"
                  : "bg-[#f5f0ff] text-[#0f0a1e]"
              }`}
            >
              {h.highlight && (
                <div className="absolute top-0 right-0 w-32 h-32 blob opacity-20 bg-white translate-x-6 -translate-y-6" />
              )}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{h.emoji}</span>
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      h.highlight
                        ? "bg-white/20 text-white"
                        : "bg-[#c4a8ff]/30 text-[#7a2ef5]"
                    }`}
                  >
                    {h.result}
                  </span>
                </div>
                <h3
                  className={`font-display text-xl font-bold mb-3 ${
                    h.highlight ? "text-white" : "text-[#0f0a1e]"
                  }`}
                >
                  {h.name}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    h.highlight ? "text-white/80" : "text-gray-500"
                  }`}
                >
                  {h.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
