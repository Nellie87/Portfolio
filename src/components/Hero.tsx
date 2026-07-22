export default function Hero() {
  return (
    <section id="hero" className="journal-page h-full">
      <div>
        <span className="journal-sticker">Nairobi, Kenya</span>
        <h1 className="journal-title mt-2">
          Hi! I&rsquo;m Nelius Ndung&rsquo;u
        </h1>
        <p className="journal-subtitle mt-1">
          Full-stack engineer — <strong>Next.js</strong>, <strong>React</strong> &amp;{" "}
          <strong>Machine Learning</strong>
        </p>
      </div>

      {/* Polaroid avatar */}
      <div className="flex justify-center my-1">
        <div className="journal-polaroid journal-card--tilted-left relative" style={{ width: "7.5rem" }}>
          <div className="journal-tape" />
          <div
            className="aspect-square flex items-center justify-center rounded-sm"
            style={{ background: "linear-gradient(145deg, #e8d4b8, #c9a882)" }}
          >
            <span className="font-display text-3xl font-bold text-white/90">NN</span>
          </div>
          <p className="journal-polaroid-caption">that&rsquo;s me ✦</p>
        </div>
      </div>

      {/* Skill stickers */}
      <div className="flex flex-wrap gap-1.5 justify-center">
        {[
          { label: "Next.js", rot: "-2deg" },
          { label: "React",   rot: "1.5deg" },
          { label: "Python",  rot: "-1deg" },
          { label: "Laravel", rot: "2deg" },
          { label: "ML",      rot: "-1.5deg" },
        ].map(({ label, rot }) => (
          <span key={label} className="journal-sticker journal-sticker--sage" style={{ transform: `rotate(${rot})` }}>
            {label}
          </span>
        ))}
      </div>

      <div className="journal-divider" />

      {/* Actions */}
      <div className="flex flex-wrap gap-2 justify-center">
        <a href="/cv.pdf" download className="journal-btn journal-btn--fill card-lift">
          ↓ CV
        </a>
        <a href="mailto:nelliwndungu@gmail.com" className="journal-btn card-lift">
          Hire Me
        </a>
      </div>

      {/* Social row */}
      <div className="flex items-center justify-center gap-3 mt-1">
        {[
          { href: "https://linkedin.com", label: "in" },
          { href: "https://github.com", label: "gh" },
        ].map(({ href, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="journal-sticker card-lift"
            style={{ transform: "rotate(1deg)" }}
          >
            {label}
          </a>
        ))}
        <span className="journal-subtitle text-sm">+254 783466234</span>
      </div>
    </section>
  );
}
