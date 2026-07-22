export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#f7f9f8]">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <span className="text-xs font-semibold tracking-widest text-[#1a6b5c] uppercase">
          Let&apos;s Talk
        </span>
        <h2 className="font-display text-4xl md:text-5xl font-black text-[#141816] mt-2 mb-4">
          Get In Touch
        </h2>
        <p className="text-gray-500 text-lg mb-10">
          Whether you&apos;re looking to build something new, collaborate on a project, or just say
          hi — my inbox is always open.
        </p>

        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {[
            { label: "Email", value: "nelliwndungu@gmail.com", href: "mailto:nelliwndungu@gmail.com" },
            { label: "Location", value: "Nairobi, Kenya", href: "#" },
          ].map(({ label, value, href }) => (
            <a
              key={label}
              href={href}
              className="bg-white border border-[#e4f0ec] rounded-2xl p-5 card-lift text-left block"
            >
              <p className="text-xs text-gray-400 font-semibold tracking-wide uppercase mb-1">{label}</p>
              <p className="text-sm font-medium text-[#141816] break-all">{value}</p>
            </a>
          ))}
        </div>

        <a
          href="mailto:nelliwndungu@gmail.com"
          className="inline-flex items-center gap-3 bg-[#1a6b5c] text-white font-semibold text-lg px-8 py-4 rounded-full hover:bg-[#155e50] transition-colors"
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
