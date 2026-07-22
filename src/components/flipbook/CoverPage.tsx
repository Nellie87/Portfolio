export default function CoverPage() {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center text-center relative overflow-hidden p-6">
      {/* Pasted cover panel — like a book cover on the page */}
      <div className="relative w-full h-full rounded-sm overflow-hidden bg-gradient-to-br from-[#2a1a10] via-[#4a3020] to-[#3d2818] text-[#f5ead8] shadow-[4px_6px_20px_rgba(0,0,0,0.35)] border border-[#5c4033]/50 flex flex-col items-center justify-center"
        style={{ transform: "rotate(-0.8deg)" }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(#f5ead8 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="absolute top-5 left-5 right-5 h-px bg-[#f5ead8]/15" />
        <div className="absolute bottom-5 left-5 right-5 h-px bg-[#f5ead8]/15" />

        <div className="relative z-10 px-4">
          <p className="text-[10px] font-semibold tracking-[0.35em] uppercase text-[#c4a882] mb-4">
            Portfolio
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-black leading-tight mb-2">
            Nelius
            <br />
            Ndung&rsquo;u
          </h1>
          <div className="w-12 h-px bg-[#c4a882]/50 mx-auto my-4" />
          <p className="text-[#d4c4a8] text-sm font-medium tracking-wide">
            Software Engineer
          </p>
          <p className="text-[#8a7060] text-xs mt-1">Nairobi, Kenya</p>

          <div className="mt-8 w-16 h-16 mx-auto rounded-full border-2 border-[#c4a882]/40 flex items-center justify-center font-display text-xl font-black text-[#f5ead8]">
            NN
          </div>
        </div>

        <p className="absolute bottom-5 text-[#8a7060] text-[10px] tracking-widest">
          TURN PAGE →
        </p>
      </div>
    </div>
  );
}
