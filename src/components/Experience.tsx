const experience = [
  {
    role: "Software Engineer Intern",
    company: "Craft Silicon",
    period: "Jan 2025 – Mar 2025",
    location: "Kenya",
    bullets: [
      "Gained hands-on experience with PHP web app development.",
      "Analysed and interpreted system logs to troubleshoot technical issues.",
      "Wrote clear and structured technical documentation for future maintenance.",
    ],
  },
];

const education = [
  {
    degree: "Interactive Design Course",
    school: "Tallinn University",
    period: "Feb 2026 – May 2026",
    location: "Tallinn, Estonia",
    note: "UI/UX Design specialisation",
  },
  {
    degree: "BSc — Informatics & Computer Science",
    school: "Strathmore University",
    period: "Jun 2022 – Aug 2026",
    location: "Nairobi, Kenya",
    note: "GPA: A — First Class Honours",
  },
];

const certifications = [
  "Cybersecurity – IBM",
  "Hack The Box: Web Requests",
  "Explore AI with Microsoft Copilot",
  "Safaricom Architecture & Design Course",
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#fdfbff]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest text-[#8b4fff] uppercase">
            Background
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black text-[#0f0a1e] mt-2">
            Experience &amp; Education
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Experience */}
          <div>
            <h3 className="font-display text-2xl font-bold text-[#0f0a1e] mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#8b4fff] text-white flex items-center justify-center text-sm">💼</span>
              Work
            </h3>
            <div className="space-y-6">
              {experience.map((exp) => (
                <div
                  key={exp.company}
                  className="relative pl-6 border-l-2 border-[#c4a8ff]"
                >
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#8b4fff] border-2 border-white" />
                  <div className="bg-white border border-[#ede5ff] rounded-2xl p-5 card-lift">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h4 className="font-semibold text-[#0f0a1e]">{exp.role}</h4>
                        <p className="text-[#8b4fff] font-medium text-sm">{exp.company}</p>
                      </div>
                      <span className="text-xs text-gray-400 bg-[#f5f0ff] px-3 py-1 rounded-full">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {exp.bullets.map((b) => (
                        <li key={b} className="flex gap-2 text-sm text-gray-500">
                          <span className="text-[#8b4fff] mt-0.5">▸</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <h3 className="font-display text-2xl font-bold text-[#0f0a1e] mt-12 mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#8b4fff] text-white flex items-center justify-center text-sm">🏅</span>
              Certifications
            </h3>
            <div className="flex flex-wrap gap-3">
              {certifications.map((c) => (
                <span
                  key={c}
                  className="bg-[#ede5ff] text-[#7a2ef5] font-medium text-sm px-4 py-2 rounded-full"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="font-display text-2xl font-bold text-[#0f0a1e] mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#8b4fff] text-white flex items-center justify-center text-sm">🎓</span>
              Education
            </h3>
            <div className="space-y-6">
              {education.map((edu) => (
                <div
                  key={edu.school}
                  className="relative pl-6 border-l-2 border-[#c4a8ff]"
                >
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#c4a8ff] border-2 border-white" />
                  <div className="bg-white border border-[#ede5ff] rounded-2xl p-5 card-lift">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h4 className="font-semibold text-[#0f0a1e]">{edu.degree}</h4>
                        <p className="text-[#8b4fff] font-medium text-sm">{edu.school}</p>
                      </div>
                      <span className="text-xs text-gray-400 bg-[#f5f0ff] px-3 py-1 rounded-full">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">{edu.note}</p>
                    <p className="text-xs text-gray-400 mt-1">{edu.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
