export default function Footer() {
  return (
    <footer className="bg-[#141816] text-gray-400 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-display font-bold text-xl text-white">
          NN<span className="text-[#1a6b5c]">.</span>
        </span>
        <p className="text-sm text-center">
          © {new Date().getFullYear()} Nelius Ndung&apos;u. Built with Next.js.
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
              className="text-sm hover:text-[#5a9e8f] transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
