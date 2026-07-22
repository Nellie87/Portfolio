const hackathons = [
  {
    name: "Digital Explorers",
    result: "Recruitment Win",
    desc: "Designed and architected a human-in-the-loop matching system for duplicate data files. Selected as 1 of 20 Kenyans for a 4-month internship in Estonia.",
    highlight: true,
  },
  {
    name: "Hack4PWD",
    result: "Award-Winning",
    desc: "Developed an award-winning app supporting text-to-speech and speech-to-text conversion, designed for inclusivity and accessibility.",
    highlight: true,
  },
  {
    name: "Impact Africa Network",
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
          <span className="text-xs font-semibold tracking-widest text-[#1a6b5c] uppercase">
            Competitions
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black text-[#141816] mt-2">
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
              className={`p-7 border-t ${
                h.highlight
                  ? "border-[#1a6b5c] bg-[#f0f5f3]"
                  : "border-[#d8e5e1] bg-transparent"
              }`}
            >
              <div>
                <div className="flex items-center justify-end mb-4">
                  <span className="text-xs font-semibold tracking-wide uppercase text-[#1a6b5c]">
                    {h.result}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold mb-3 text-[#141816]">
                  {h.name}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500">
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
