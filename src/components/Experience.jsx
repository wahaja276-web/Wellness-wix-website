import React, { useState } from 'react';
import bgimg from '../assets/images/bgimg.png';

const ExperienceSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const experienceBg =
    bgimg;

  return (
    <section
      id="wellness"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#f6f2ea] py-16 sm:py-20"
    >
      {/* Full-Bleed Background Image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-right"
        style={{ backgroundImage: `url(${experienceBg})` }}
      />

      {/* Left Soft Warm-Cream Gradient Overlay (for crisp text contrast while keeping right scene visible) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#f8f5ef]/95 via-[#f6f2ea]/85 to-transparent lg:via-[#f6f2ea]/55"
      />

      {/* Subtle Leaf Shadow / Botanical Corner Accent on Bottom-Left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#3f4d36]/15 blur-xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          
          {/* Left Content Column */}
          <div className="max-w-xl lg:col-span-6">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#cbbda5]" />
              <span className="text-[11px] font-medium tracking-[0.18em] text-[#7c7568] uppercase">
                THE EXPERIENCE
              </span>
            </div>

            {/* Serif Headline */}
            <h2 className="mt-4 font-serif text-4xl leading-[1.06] font-normal tracking-tight text-[#17231e] sm:text-5xl lg:text-[62px]">
              Well-being
              <br />
              that fits into
              <br />
              <span className="text-[#e3a857]">your life.</span>
            </h2>

            {/* Description */}
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#64685f] sm:text-[15px]">
              Discover a more intentional approach to wellness &mdash; designed
              to help you slow down, reconnect and move forward feeling your
              best.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#explore-experience"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#f3c586] to-[#e7aa62] py-1.5 pr-1.5 pl-5 text-sm font-medium text-[#1c251e] shadow-sm transition-all hover:brightness-105"
              >
                <span>Explore the experience</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#192620] text-[#f5f0e6] transition-transform duration-200 group-hover:translate-x-0.5">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </span>
              </a>

              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                className="group inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.12em] text-[#5e635a] uppercase transition-colors hover:text-[#17231e]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#cfc8ba] bg-white/75 text-[#2c352d] shadow-2xs backdrop-blur-xs transition-all group-hover:border-[#9e9482] group-hover:bg-white">
                  <svg className="ml-0.5 h-3 w-3 fill-current" viewBox="0 0 12 12">
                    <path d="M3 2.2v7.6a.6.6 0 00.9.52l6.4-3.8a.6.6 0 000-1.04L3.9 1.68A.6.6 0 003 2.2z" />
                  </svg>
                </span>
                <span>WATCH VIDEO</span>
              </button>
            </div>
          </div>

          {/* Right Side Floating Frosted Glass Cards */}
          <div className="relative flex min-h-[300px] flex-col justify-between gap-6 sm:min-h-[380px] lg:col-span-6 lg:min-h-[480px]">
            
            {/* Card 1: "Relax Deeper" (Upper-Center of Arch) */}
            <div className="self-start sm:ml-12 lg:mt-2 lg:ml-16">
              <div className="w-36 rounded-2xl border border-white/70 bg-[#f4f1e8]/75 p-4 text-[#232b24] shadow-[0_10px_30px_rgba(23,35,30,0.08)] backdrop-blur-md">
                <div className="flex items-start justify-between">
                  {/* Circular Lotus Icon Badge */}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#dce3d3]/90 text-[#4c5d3f]">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 5C9.5 9 9.5 13 12 17C14.5 13 14.5 9 12 5Z" />
                      <path d="M12 17C8 13.5 5.5 12 3.5 12.5C4.5 16 7.5 17.5 12 17Z" />
                      <path d="M12 17C16 13.5 18.5 12 20.5 12.5C19.5 16 16.5 17.5 12 17Z" />
                    </svg>
                  </span>
                  <span className="h-2 w-2 rounded-full bg-white" />
                </div>

                <p className="mt-3 font-serif text-sm leading-snug font-medium text-[#222a23]">
                  Relax
                  <br />
                  Deeper
                </p>
                <div className="mt-2.5 h-[1px] w-7 bg-[#cbbda5]" />
              </div>
            </div>

            {/* Card 2: "Feel Brighter" (Bottom-Right Corner) */}
            <div className="self-end lg:mt-auto">
              <div className="w-36 rounded-2xl border border-white/75 bg-[#f5f1e8]/85 p-4 text-[#232b24] shadow-[0_10px_30px_rgba(23,35,30,0.1)] backdrop-blur-md">
                <div className="flex items-start justify-between">
                  {/* Circular Sun Icon Badge */}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f3e2ca]/90 text-[#c98b44]">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="3.5" />
                      <path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6l1.4 1.4m10 10l1.4 1.4m0-12.8L17 7m-10 10l-1.4 1.4" />
                    </svg>
                  </span>
                  <span className="h-2 w-2 rounded-full bg-white" />
                </div>

                <p className="mt-3 font-serif text-sm leading-snug font-medium text-[#222a23]">
                  Feel
                  <br />
                  Brighter
                </p>
                <div className="mt-2.5 h-[1px] w-7 bg-[#d8be96]" />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setIsVideoOpen(false)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/20 bg-[#1c251f] text-[#f5f1e8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <span className="font-serif text-lg">The Lumora Experience</span>
              <button
                type="button"
                onClick={() => setIsVideoOpen(false)}
                aria-label="Close video"
                className="rounded-full p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex aspect-video items-center justify-center bg-black/40 p-6 text-center text-sm text-[#dcd6c8]">
              Yahan aap apna wellness experience video (`&lt;video controls src="..." /&gt;` ya YouTube iframe) embed kar sakte hain.
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ExperienceSection;