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
    <section id="experience" className="py-24 bg-[#f7f9f8]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest text-[#1a6b5c] uppercase">
            Background
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black text-[#141816] mt-2">
            Experience &amp; Education
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Experience */}
          <div>
            <h3 className="font-display text-2xl font-bold text-[#141816] mb-8">
              Work
            </h3>
            <div className="space-y-6">
              {experience.map((exp) => (
                <div
                  key={exp.company}
                  className="relative pl-6 border-l-2 border-[#5a9e8f]"
                >
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#1a6b5c] border-2 border-white" />
                  <div className="bg-white border border-[#e4f0ec] rounded-2xl p-5 card-lift">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h4 className="font-semibold text-[#141816]">{exp.role}</h4>
                        <p className="text-[#1a6b5c] font-medium text-sm">{exp.company}</p>
                      </div>
                      <span className="text-xs text-gray-400 bg-[#f0f5f3] px-3 py-1 rounded-full">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {exp.bullets.map((b) => (
                        <li key={b} className="flex gap-2 text-sm text-gray-500">
                          <span className="text-[#1a6b5c] mt-0.5">▸</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <h3 className="font-display text-2xl font-bold text-[#141816] mt-12 mb-6">
              Certifications
            </h3>
            <div className="flex flex-wrap gap-3">
              {certifications.map((c) => (
                <span
                  key={c}
                  className="bg-[#e4f0ec] text-[#155e50] font-medium text-sm px-4 py-2 rounded-full"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="font-display text-2xl font-bold text-[#141816] mb-8">
              Education
            </h3>
            <div className="space-y-6">
              {education.map((edu) => (
                <div
                  key={edu.school}
                  className="relative pl-6 border-l-2 border-[#5a9e8f]"
                >
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#5a9e8f] border-2 border-white" />
                  <div className="bg-white border border-[#e4f0ec] rounded-2xl p-5 card-lift">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h4 className="font-semibold text-[#141816]">{edu.degree}</h4>
                        <p className="text-[#1a6b5c] font-medium text-sm">{edu.school}</p>
                      </div>
                      <span className="text-xs text-gray-400 bg-[#f0f5f3] px-3 py-1 rounded-full">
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
