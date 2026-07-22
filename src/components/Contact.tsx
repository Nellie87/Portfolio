export default function Contact() {
  return (
    <section id="contact" className="journal-page h-full">
      <div className="text-center">
        <span className="journal-label">Let&apos;s Talk</span>
        <h2 className="journal-title mt-0.5">Get In Touch</h2>
        <p className="journal-subtitle mt-1">
          Open to collaborations, new projects, or just saying hi.
        </p>
      </div>

      {/* Contact cards — vertical stack */}
      <div className="space-y-2 mt-1">
        {[
          { icon: "✉️", label: "Email", value: "nelliwndungu@gmail.com", href: "mailto:nelliwndungu@gmail.com" },
          { icon: "📞", label: "Phone", value: "+254 783466234", href: "tel:+254783466234" },
          { icon: "📍", label: "Based in", value: "Nairobi, Kenya", href: "#" },
        ].map(({ icon, label, value, href }, i) => (
          <a
            key={label}
            href={href}
            className={`journal-card flex items-center gap-3 card-lift ${
              i % 2 === 0 ? "journal-card--tilted-left" : "journal-card--tilted-right"
            }`}
          >
            <span className="text-xl w-8 text-center">{icon}</span>
            <div>
              <p className="journal-label text-xs mb-0">{label}</p>
              <p className="text-sm font-medium">{value}</p>
            </div>
          </a>
        ))}
      </div>

      <div className="journal-divider" />

      <div className="text-center">
        <a href="mailto:nelliwndungu@gmail.com" className="journal-btn journal-btn--fill card-lift">
          Send a Message →
        </a>
      </div>

      {/* Handwritten sign-off */}
      <p className="text-center font-display text-lg text-[var(--ink-muted)] mt-2" style={{ transform: "rotate(-1deg)" }}>
        — Nelius
      </p>
    </section>
  );
}
