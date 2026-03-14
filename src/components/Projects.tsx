const projects = [
  {
    title: "Cries Classifier",
    desc: "Machine learning model that distinguishes different cry sounds to notify deaf or hard-of-hearing parents.",
    tags: ["Python", "Machine Learning", "Accessibility"],
    emoji: "👶",
    github: "#",
  },
  {
    title: "Sign Language Classifier",
    desc: "ML model using the American Sign Language dataset to classify hand gestures into corresponding letters.",
    tags: ["Python", "TensorFlow", "Computer Vision"],
    emoji: "🤟",
    github: "#",
  },
  {
    title: "Hotel Booking Website",
    desc: "Full hotel website enabling users to book rooms and conference halls with secure booking and a user-friendly interface.",
    tags: ["Next.js", "Laravel", "Supabase"],
    emoji: "🏨",
    github: "#",
  },
  {
    title: "Diabetrack",
    desc: "Platform for diabetic patients to log readings, view analytics, and book appointments with doctors who review trends.",
    tags: ["React", "Python", "Health Tech"],
    emoji: "💉",
    github: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-[#0f0a1e] relative overflow-hidden">
      {/* Decorative blobs */}
      <div
        className="absolute top-0 right-0 w-96 h-96 blob opacity-10"
        style={{ background: "radial-gradient(circle, #8b4fff, #5718ba)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 blob-2 opacity-10"
        style={{ background: "radial-gradient(circle, #c4a8ff, #7a2ef5)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest text-[#c4a8ff] uppercase">
            My Work
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black text-white mt-2">
            Featured Projects
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            A selection of projects spanning machine learning, full-stack development, and
            accessibility-first design.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <div
              key={p.title}
              className="group bg-[#1a1030] border border-[#2a1f45] rounded-2xl p-7 card-lift hover:border-[#8b4fff] transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl">{p.emoji}</span>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-600 hover:text-[#c4a8ff] transition-colors"
                  aria-label={`GitHub for ${p.title}`}
                >
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
                  </svg>
                </a>
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-[#c4a8ff] transition-colors">
                {p.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-semibold text-[#c4a8ff] bg-[#2a1f45] px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
