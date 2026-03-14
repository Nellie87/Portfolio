export default function Footer() {
  return (
    <footer className="bg-[#0f0a1e] text-gray-400 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-display font-bold text-xl text-white">
          NN<span className="text-[#8b4fff]">.</span>
        </span>
        <p className="text-sm text-center">
          © {new Date().getFullYear()} Nelius Ndung&apos;u. Built with Next.js &amp; ☕
        </p>
        <div className="flex gap-4">
          {[
            { label: "LinkedIn", href: "https://linkedin.com" },
            { label: "GitHub", href: "https://github.com" },
            { label: "Email", href: "mailto:nelliwndungu@gmail.com" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-sm hover:text-[#c4a8ff] transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
