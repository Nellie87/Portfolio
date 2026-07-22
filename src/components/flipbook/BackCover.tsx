export default function BackCover() {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center text-center relative overflow-hidden p-6">
      <div
        className="relative w-full h-full rounded-sm overflow-hidden bg-gradient-to-br from-[#1a0f08] via-[#2a1a10] to-[#3d2818] text-[#f5ead8] shadow-[4px_6px_20px_rgba(0,0,0,0.35)] border border-[#5c4033]/50 flex flex-col items-center justify-center"
        style={{ transform: "rotate(0.6deg)" }}
      >
        <div className="relative z-10">
          <span className="font-display font-bold text-3xl">
            NN<span className="text-[#c4a882]">.</span>
          </span>
          <p className="text-[#8a7060] text-xs mt-3">
            © {new Date().getFullYear()} Nelius Ndung&apos;u
          </p>
          <p className="text-[#6a5040] text-[10px] mt-1">Built with Next.js &amp; ☕</p>

          <div className="flex justify-center gap-5 mt-6">
            {[
              { label: "LinkedIn", href: "https://linkedin.com" },
              { label: "GitHub", href: "https://github.com" },
              { label: "Email", href: "mailto:nelliwndungu@gmail.com" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target={label !== "Email" ? "_blank" : undefined}
                rel="noreferrer"
                className="text-xs text-[#a08060] hover:text-[#f5ead8] transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
