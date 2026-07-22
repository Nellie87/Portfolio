import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#f7f9f8] pt-16"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-8 lg:gap-16 items-center py-20">
        {/* Copy */}
        <div className="fade-up md:pr-4" style={{ animationDelay: "0.1s" }}>
          <span className="inline-block text-[#1a6b5c] text-xs font-semibold tracking-widest uppercase mb-6">
            Software Engineer — Nairobi, Kenya
          </span>
          <h1 className="font-display text-5xl md:text-6xl font-black leading-tight text-[#141816] mb-4">
            Hi! I&rsquo;m{" "}
            <span className="text-[#1a6b5c]">Nelius</span>
            <br />
            Ndung&rsquo;u
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-md">
            Full-stack engineer specialising in{" "}
            <strong className="text-[#1a6b5c]">Next.js</strong>,{" "}
            <strong className="text-[#1a6b5c]">React</strong> &amp;{" "}
            <strong className="text-[#1a6b5c]">Machine Learning</strong>. I build
            fast, accessible, and thoughtfully designed digital products.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="/cv.pdf"
              download
              className="flex items-center gap-2 bg-[#141816] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#0d3d34] transition-colors"
            >
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a1 1 0 011 1v9.586l2.293-2.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V3a1 1 0 011-1z" />
                <path d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" />
              </svg>
              Download CV
            </a>
            <a
              href="mailto:nelliwndungu@gmail.com"
              className="flex items-center gap-2 border-2 border-[#1a6b5c] text-[#1a6b5c] font-semibold px-6 py-3 rounded-full hover:bg-[#eef5f2] transition-colors"
            >
              Hire Me
            </a>
          </div>

          <div className="flex items-center gap-5">
            {[
              {
                href: "https://linkedin.com",
                label: "LinkedIn",
                icon: (
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" />
                ),
              },
              {
                href: "https://github.com",
                label: "GitHub",
                icon: (
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
                ),
              },
            ].map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full bg-[#e4f0ec] flex items-center justify-center text-[#155e50] hover:bg-[#1a6b5c] hover:text-white transition-colors"
              >
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  {icon}
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Circular portrait */}
        <div
          className="flex justify-center md:justify-end items-center fade-up"
          style={{ animationDelay: "0.25s" }}
        >
          <div
            className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden ring-[6px] ring-[#1a6b5c]/25"
            style={{ boxShadow: "0 24px 48px rgba(26, 107, 92, 0.18)" }}
          >
            <Image
              src="/nelius.png"
              alt="Nelius Ndung'u"
              fill
              priority
              sizes="320px"
              className="object-cover object-[center_12%] scale-110"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
