export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#fdfbff] relative overflow-hidden">
      <div
        className="absolute -bottom-20 -right-20 w-80 h-80 blob opacity-15"
        style={{ background: "radial-gradient(circle, #c4a8ff, #8b4fff)" }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <span className="text-xs font-semibold tracking-widest text-[#8b4fff] uppercase">
          Let&apos;s Talk
        </span>
        <h2 className="font-display text-4xl md:text-5xl font-black text-[#0f0a1e] mt-2 mb-4">
          Get In Touch
        </h2>
        <p className="text-gray-500 text-lg mb-10">
          Whether you&apos;re looking to build something new, collaborate on a project, or just say
          hi — my inbox is always open.
        </p>

        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {[
            { icon: "✉️", label: "Email", value: "nelliwndungu@gmail.com", href: "mailto:nelliwndungu@gmail.com" },
            { icon: "📞", label: "Phone", value: "+372 589 214 45", href: "tel:+37258921445" },
            { icon: "📍", label: "Location", value: "Tallinn, Estonia", href: "#" },
          ].map(({ icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              className="bg-white border border-[#ede5ff] rounded-2xl p-5 card-lift text-left block"
            >
              <div className="text-2xl mb-2">{icon}</div>
              <p className="text-xs text-gray-400 font-semibold tracking-wide uppercase mb-1">{label}</p>
              <p className="text-sm font-medium text-[#0f0a1e] break-all">{value}</p>
            </a>
          ))}
        </div>

        <a
          href="mailto:nelliwndungu@gmail.com"
          className="inline-flex items-center gap-3 bg-[#8b4fff] text-white font-semibold text-lg px-8 py-4 rounded-full hover:bg-[#7a2ef5] transition-colors shadow-lg shadow-[#8b4fff]/30"
        >
          <span>Send Me a Message</span>
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  );
}
