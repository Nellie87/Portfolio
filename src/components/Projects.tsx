const projects = [
  {
    title: "Cries Classifier",
    desc: "Machine learning model that distinguishes different cry sounds to notify deaf or hard-of-hearing parents.",
    tags: ["Python", "Machine Learning", "Accessibility"],
    github: "#",
  },
  {
    title: "Sign Language Classifier",
    desc: "ML model using the American Sign Language dataset to classify hand gestures into corresponding letters.",
    tags: ["Python", "TensorFlow", "Computer Vision"],
    github: "#",
  },
  {
    title: "Hotel Booking Website",
    desc: "Full hotel website enabling users to book rooms and conference halls with secure booking and a user-friendly interface.",
    tags: ["Next.js", "Laravel", "Supabase"],
    github: "#",
  },
  {
    title: "Diabetrack",
    desc: "Platform for diabetic patients to log readings, view analytics, and book appointments with doctors who review trends.",
    tags: ["React", "Python", "Health Tech"],
    github: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest text-[#1a6b5c] uppercase">
            My Work
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black text-[#141816] mt-2">
            Featured Projects
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            A selection of projects spanning machine learning, full-stack development, and
            accessibility-first design.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-10 gap-y-12">
          {projects.map((p) => (
            <div key={p.title} className="group border-t border-[#d8e5e1] pt-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="font-display text-xl font-bold text-[#141816] group-hover:text-[#1a6b5c] transition-colors">
                  {p.title}
                </h3>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-400 hover:text-[#1a6b5c] transition-colors shrink-0 mt-1"
                  aria-label={`GitHub for ${p.title}`}
                >
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
                  </svg>
                </a>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs font-medium text-[#1a6b5c]">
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
