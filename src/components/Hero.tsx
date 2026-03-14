export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#fdfbff] pt-16"
    >
      {/* Background blobs */}
      <div
        className="absolute -top-24 -right-24 w-[480px] h-[480px] blob opacity-20"
        style={{ background: "radial-gradient(circle, #c4a8ff, #8b4fff)" }}
      />
      <div
        className="absolute -bottom-16 -left-16 w-[320px] h-[320px] blob-2 opacity-15"
        style={{ background: "radial-gradient(circle, #ddd0ff, #a87aff)" }}
      />
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(#8b4fff 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center py-20">
        {/* Text */}
        <div className="fade-up" style={{ animationDelay: "0.1s" }}>
          <span className="inline-block bg-[#ede5ff] text-[#7a2ef5] text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
            Software Engineer — Tallinn, Estonia
          </span>
          <h1 className="font-display text-5xl md:text-6xl font-black leading-tight text-[#0f0a1e] mb-4">
            Hi! I&rsquo;m{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-[#8b4fff]">Nelius</span>
              <span
                className="absolute bottom-1 left-0 right-0 h-3 opacity-20 rounded"
                style={{ background: "#c4a8ff" }}
              />
            </span>{" "}
            <br />
            Ndung&rsquo;u
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-md">
            Full-stack engineer specialising in <strong className="text-[#8b4fff]">Next.js</strong>,{" "}
            <strong className="text-[#8b4fff]">React</strong> &amp;{" "}
            <strong className="text-[#8b4fff]">Machine Learning</strong>. I build fast, accessible,
            and beautifully designed digital products.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="/cv.pdf"
              download
              className="flex items-center gap-2 bg-[#0f0a1e] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#5718ba] transition-colors"
            >
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a1 1 0 011 1v9.586l2.293-2.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V3a1 1 0 011-1z" />
                <path d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" />
              </svg>
              Download CV
            </a>
            <a
              href="mailto:nelliwndungu@gmail.com"
              className="flex items-center gap-2 border-2 border-[#8b4fff] text-[#8b4fff] font-semibold px-6 py-3 rounded-full hover:bg-[#f0e9ff] transition-colors"
            >
              Hire Me
            </a>
          </div>

          {/* Social links */}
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
                className="w-10 h-10 rounded-full bg-[#ede5ff] flex items-center justify-center text-[#7a2ef5] hover:bg-[#8b4fff] hover:text-white transition-colors"
              >
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  {icon}
                </svg>
              </a>
            ))}
            <span className="text-gray-400 text-sm">+372 589 214 45</span>
          </div>
        </div>

        {/* Right side — avatar blob + floating pills */}
        <div className="relative flex justify-center items-center fade-up" style={{ animationDelay: "0.3s" }}>
          {/* Big blob background */}
          <div
            className="w-72 h-72 md:w-96 md:h-96 blob floating flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #c4a8ff 0%, #8b4fff 100%)" }}
          >
            {/* Placeholder avatar initials */}
            <span className="font-display text-white text-7xl font-black select-none">NN</span>
          </div>

          {/* Floating skill chips */}
          {[
            { label: "Next.js", top: "8%",  left: "-10%", delay: "0s" },
            { label: "React",   top: "55%", left: "-14%", delay: "0.4s" },
            { label: "ML",      top: "8%",  right: "-10%", delay: "0.2s" },
            { label: "Laravel", top: "72%", right: "-8%",  delay: "0.6s" },
          ].map(({ label, ...style }) => (
            <span
              key={label}
              className="absolute bg-white shadow-lg text-[#7a2ef5] font-semibold text-sm px-4 py-2 rounded-full floating"
              style={{ ...style, animationDelay: style.delay, boxShadow: "0 8px 24px rgba(139,79,255,0.2)" }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-xs tracking-widest text-gray-400">SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#8b4fff] to-transparent animate-pulse" />
      </div>
    </section>
  );
}
