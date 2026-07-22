"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import CoverPage from "./CoverPage";
import BackCover from "./BackCover";
import BookPage from "./BookPage";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Hackathons from "@/components/Hackathons";
import Contact from "@/components/Contact";

const SPREAD_LABELS = ["Opening", "About & Work", "Projects", "Contact"];

const pages = [
  <CoverPage key="cover" />,
  <BookPage key="hero"><Hero /></BookPage>,
  <BookPage key="about"><About /></BookPage>,
  <BookPage key="experience"><Experience /></BookPage>,
  <BookPage key="projects"><Projects /></BookPage>,
  <BookPage key="hackathons"><Hackathons /></BookPage>,
  <BookPage key="contact"><Contact /></BookPage>,
  <BackCover key="back" />,
];

const TOTAL_SPREADS = pages.length / 2;

function PaperBack({ side }: { side: "left" | "right" }) {
  return (
    <div className={`book-paper book-paper--back book-paper--${side}`}>
      <div className="book-paper-grain" />
    </div>
  );
}

function SheetFace({
  children,
  side,
  pageNum,
}: {
  children: React.ReactNode;
  side: "left" | "right";
  pageNum?: number;
}) {
  return (
    <div className={`book-paper book-paper--${side}`}>
      <div className="book-paper-grain" />
      <div className="book-paper-shade" />
      <div className="book-paper-content">{children}</div>
      {pageNum !== undefined && (
        <span className="book-page-number">{pageNum}</span>
      )}
    </div>
  );
}

export default function FlipBook() {
  const [spread, setSpread] = useState(0);
  const [animating, setAnimating] = useState<"next" | "prev" | null>(null);
  const [flipTarget, setFlipTarget] = useState<number | null>(null);
  const [animFromSpread, setAnimFromSpread] = useState(0);
  const touchStartX = useRef(0);

  const isBusy = animating !== null;
  const canGoNext = spread < TOTAL_SPREADS - 1 && !isBusy;
  const canGoPrev = spread > 0 && !isBusy;

  const finishFlip = useCallback(() => {
    if (flipTarget !== null) setSpread(flipTarget);
    setAnimating(null);
    setFlipTarget(null);
  }, [flipTarget]);

  const handleFlipEnd = useCallback(
    (e: React.AnimationEvent) => {
      if (e.animationName !== "flipOutRight" && e.animationName !== "flipInLeft") return;
      finishFlip();
    },
    [finishFlip]
  );

  const goTo = useCallback(
    (target: number, direction: "next" | "prev") => {
      if (isBusy || target === spread || target < 0 || target >= TOTAL_SPREADS) return;
      setAnimFromSpread(spread);
      setFlipTarget(target);
      setAnimating(direction);
    },
    [isBusy, spread]
  );

  const goNext = useCallback(() => {
    if (canGoNext) goTo(spread + 1, "next");
  }, [canGoNext, spread, goTo]);

  const goPrev = useCallback(() => {
    if (canGoPrev) goTo(spread - 1, "prev");
  }, [canGoPrev, spread, goTo]);

  /* Swap content mid-flip when page is edge-on (invisible) */
  useEffect(() => {
    if (!animating || flipTarget === null) return;
    const timer = setTimeout(() => setSpread(flipTarget), 360);
    return () => clearTimeout(timer);
  }, [animating, flipTarget]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  const target = flipTarget ?? spread;
  const fromSpread = animating ? animFromSpread : spread;

  return (
    <div className="open-book-scene">
      <div className="meadow-bg" aria-hidden="true">
        <div className="meadow-flowers" />
      </div>

      <header className="open-book-header">
        <span className="font-hand text-2xl text-white drop-shadow-md">
          NN<span className="text-[#e8c890]">.</span>
        </span>
        <div className="flex items-center gap-3">
          <span className="font-hand text-sm text-white/80 hidden sm:inline drop-shadow">
            {SPREAD_LABELS[spread]}
          </span>
          <span className="font-hand text-sm text-[#3d2b1f] bg-[#f5ead8]/90 px-3 py-1 rounded-full shadow">
            {spread + 1} / {TOTAL_SPREADS}
          </span>
        </div>
        <a
          href="mailto:nelliwndungu@gmail.com"
          className="font-hand text-base text-[#f5ead8] hover:text-white transition-colors hidden sm:inline drop-shadow"
        >
          Hire Me
        </a>
      </header>

      <div
        className="open-book-stage"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="open-book-tilt">
          <div className="open-book-ground-shadow" aria-hidden="true" />

          <div className="open-book-volume">
            {/* 3D page block — stacked layers for thickness */}
            <div className="book-block" aria-hidden="true">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="book-block-layer"
                  style={{ transform: `translateZ(${-i * 2 - 2}px)` }}
                />
              ))}
            </div>

            <div className="book-leather book-leather--top" />
            <div className="book-leather book-leather--bottom" />
            <div className="book-leather book-leather--left" />
            <div className="book-leather book-leather--right" />

            <div className="page-stack page-stack--left" aria-hidden="true" />
            <div className="page-stack page-stack--right" aria-hidden="true" />

            <div className="book-spread">
              {/* Left page — slight tilt toward viewer */}
              <div className={`book-half book-half--left ${animating ? "book-half--flipping" : ""}`}>
                {animating === "prev" ? (
                  <>
                    <div className="book-sheet book-sheet--base">
                      <SheetFace side="left" pageNum={target * 2 + 1}>
                        {pages[target * 2]}
                      </SheetFace>
                    </div>
                    <div
                      className="book-sheet book-sheet--flip-in-left"
                      onAnimationEnd={handleFlipEnd}
                    >
                      <SheetFace side="left" pageNum={fromSpread * 2 + 1}>
                        {pages[fromSpread * 2]}
                      </SheetFace>
                      <PaperBack side="left" />
                    </div>
                  </>
                ) : (
                  <div className="book-sheet book-sheet--static">
                    <SheetFace side="left" pageNum={spread * 2 + 1}>
                      {pages[spread * 2]}
                    </SheetFace>
                  </div>
                )}
              </div>

              <div className="book-spine" aria-hidden="true">
                <div className="book-spine-curve" />
              </div>

              {/* Right page */}
              <div className={`book-half book-half--right ${animating ? "book-half--flipping" : ""}`}>
                {animating === "next" ? (
                  <>
                    <div className="book-sheet book-sheet--base">
                      <SheetFace side="right" pageNum={target * 2 + 2}>
                        {pages[target * 2 + 1]}
                      </SheetFace>
                    </div>
                    <div
                      className="book-sheet book-sheet--flip-out-right"
                      onAnimationEnd={handleFlipEnd}
                    >
                      <SheetFace side="right" pageNum={fromSpread * 2 + 2}>
                        {pages[fromSpread * 2 + 1]}
                      </SheetFace>
                      <PaperBack side="right" />
                    </div>
                  </>
                ) : (
                  <div className="book-sheet book-sheet--static">
                    <SheetFace side="right" pageNum={spread * 2 + 2}>
                      {pages[spread * 2 + 1]}
                    </SheetFace>
                  </div>
                )}
              </div>
            </div>
          </div>

          <button
            className="flipbook-zone flipbook-zone-left"
            onClick={goPrev}
            disabled={!canGoPrev}
            aria-label="Previous page"
          />
          <button
            className="flipbook-zone flipbook-zone-right"
            onClick={goNext}
            disabled={!canGoNext}
            aria-label="Next page"
          />
        </div>
      </div>

      <nav className="open-book-nav">
        <button onClick={goPrev} disabled={!canGoPrev} className="flipbook-nav-btn" aria-label="Previous">
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <div className="flex gap-2">
          {SPREAD_LABELS.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i, i > spread ? "next" : "prev")}
              disabled={isBusy || i === spread}
              className={`h-2 rounded-full transition-all ${
                i === spread ? "bg-[#f5ead8] w-6" : "bg-white/30 w-2 hover:bg-white/50"
              }`}
              aria-label={`Go to spread ${i + 1}`}
            />
          ))}
        </div>

        <button onClick={goNext} disabled={!canGoNext} className="flipbook-nav-btn" aria-label="Next">
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </nav>

      <p className="open-book-hint">Arrow keys · click edges · swipe to turn pages</p>
    </div>
  );
}
