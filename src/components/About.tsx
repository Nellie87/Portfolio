const skills = [
  { label: "PHP / Laravel",    pct: 80 },
  { label: "Next.js / React",  pct: 88 },
  { label: "Python / ML",      pct: 82 },
  { label: "UI/UX Design",     pct: 75 },
  { label: "Supabase / SQL",   pct: 72 },
  { label: "Git / DevOps",     pct: 78 },
];

const services = [
  {
    title: "Full-Stack Dev",
    desc: "End-to-end web applications with Next.js, React and Laravel backends.",
  },
  {
    title: "Machine Learning",
    desc: "Custom ML models for classification, NLP, and accessibility tooling.",
  },
  {
    title: "UI/UX Design",
    desc: "Pixel-perfect, accessible interfaces with thoughtful UX patterns.",
  },
  {
    title: "Cybersecurity",
    desc: "Web security best practices — IBM-certified cybersecurity knowledge.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(#1a6b5c 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest text-[#1a6b5c] uppercase">
            About Me
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black text-[#141816] mt-2">
            Need Creative Code?{" "}
            <span className="text-[#1a6b5c]">I can Help You!</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">
            Product Designer and Software Engineer working at the intersection of code and
            creativity. 3+ years building products that are fast, beautiful, and truly useful.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Skills */}
          <div>
            <h3 className="font-display text-2xl font-bold text-[#141816] mb-8">
              My Technical Skills
            </h3>
            <div className="space-y-5">
              {skills.map(({ label, pct }) => (
                <div key={label}>
                  <div className="flex justify-between text-sm font-medium text-gray-700 mb-1.5">
                    <span>{label}</span>
                    <span className="text-[#1a6b5c]">{pct}%</span>
                  </div>
                  <div className="h-2 bg-[#e4f0ec] rounded-full overflow-hidden">
                    <div
                      className="h-full skill-bar rounded-full bg-[#1a6b5c]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Service cards */}
          <div className="grid grid-cols-2 gap-4">
            {services.map(({ title, desc }) => (
              <div
                key={title}
                className="card-lift bg-[#f7f9f8] border border-[#e4f0ec] rounded-2xl p-5"
              >
                <h4 className="font-semibold text-[#141816] mb-1">{title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
