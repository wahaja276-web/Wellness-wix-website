import React from 'react';
import image2 from '../assets/images/image 2.png';
import leaf from '../assets/images/leaf.png';
import sun from '../assets/images/sun.png';
import lotusIcon from '../assets/images/Lotus icon.png';


const Hero = () => {
  return (
    <section
      id="home"
      className="relative -mt-20 min-h-svh overflow-hidden bg-[#2c382c] pt-28 pb-12 text-white sm:pt-32"
    >
      {/* Background Image */}
    <div
  aria-hidden="true"
  className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-right  "
  style={{ backgroundImage: `url("${image2}")` }}
/>

      {/* Left Olive-Sage Overlay + Soft Vignette for Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0  from-[#2c3a2d]/95 via-[#354435]/70 to-black/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[28%] hidden 	h-130 w-90 rounded-b-full border-r-8 border-[#485942]/50 lg:block"
      />

      <div className="relative z-10 mx-auto flex w-full flex-1 max-w-7xl flex-col justify-between px-4 sm:px-6 lg:px-8">
        {/* Main Left Hero Content */}
        <div className="my-auto max-w-xl py-6">
          {/* Eyebrow Label */}
          <div className="flex items-center gap-3">
            <span className="h-1 w-7 bg-[#d8c8a8]/70" />
            <span className="text-[11px] font-medium tracking-[0.18em] text-[#e2d8c3] uppercase">
              WELLNESS &bull; LIFESTYLE &bull; WELL-BEING
            </span>
          </div>

          {/* Headline */}
          <h1 className="mt-4 font-serif text-4xl leading-[1.08] font-semibold tracking-tight text-[#faf7f2] sm:text-5xl lg:text-[62px]">
            A Better Way to
            <br />
            Feel, Live &amp;{' '}
            <span className="font-normal italic text-[#e8b474]">Thrive.</span>
          </h1>

          {/* Subcopy */}
          <p className="mt-5 max-w-md text-sm leading-relaxed text-[#e5e0d5]/90 sm:text-base">
            Thoughtfully designed wellness experiences that help you feel more
            balanced, energized and connected &mdash; every day.
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#services"
              className="group inline-flex items-center gap-3 rounded-full border  border-white/50 hover:border-white/90  py-1.5 pr-1.5 pl-5 text-sm font-medium text-[white] shadow-md transition-all hover:brightness-105"
            >
              <span>Explore Our Approach</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1f2922] text-[#f7f2e8] transition-transform duration-200 group-hover:translate-x-0.5">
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

            <a
              href="#get-started"
              className="inline-flex h-11 items-center justify-center rounded-full border border-white/35 bg-[#263127]/45 px-6 text-sm font-medium text-[#f5f1e8] backdrop-blur-xs transition-colors hover:border-white/60 hover:bg-[#263127]/70"
            >
              Get Started
            </a>
          </div>
        </div>

        {/* Floating Card 1: "Balance Your Life" (Center-Left / Above Table) */}
        <div className="my-4 self-center sm:my-0 lg:pointer-events-none lg:absolute lg:top-24 lg:left-[49%] lg:z-20">
          <div className="w-36 rounded-2xl border border-white/60 bg-[#f6f1e6]/95 p-3.5 text-[#2a3127] shadow-lg backdrop-blur-xs">
            <div className="flex items-start justify-between">
              {/* Green Leaf Mark */}
              <svg
                className="h-7 w-7 text-[#7d9c43]"
                viewBox="0 0 28 28"
                fill="currentColor"
              >
                <path d="M6 19C6 11.5 12.5 6 22 6C22 15.5 16.5 22 9 22H6V19Z" />
                <path
                  d="M7 21L18 10"
                  stroke="#f6f1e6"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span className="mt-0.5 h-2 w-2 rounded-full bg-[#e6b576]" />
            </div>

            <p className="mt-2.5 text-sm leading-snug font-medium text-[#2c3328]">
              Balance
              <br />
              Your Life
            </p>
            <div className="mt-2.5 h-1 w-7 bg-[#d8b382]" />
          </div>
        </div>

        {/* Bottom Row: 3 Wellness Pillars + Floating "More Energy Every Day" Card */}
        <div className="mt-6 flex flex-col justify-between gap-6 pt-4 lg:flex-row lg:items-end">
          {/* 3 Circular Pillar Badges */}
          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/25 text-[#d9e0d2] backdrop-blur-xs">
              <img src={leaf} alt="" className="h-6 w-6 object-contain" />
              </span>
              <span className="text-xs leading-tight text-[#ece8de]">
                Holistic
                <br />
                Wellness
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 shrink-0  items-center justify-center rounded-full border border-white/25 bg-black/25 text-[#d9e0d2] backdrop-blur-xs">
                <img
                  src={lotusIcon}
                  alt=""
                  className="h-6 w-6 object-contain"
                />
              </span>
              <span className="text-xs leading-tight text-[#ece8de]">
                Personalized
                <br />
                Experiences
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 shrink-0  items-center justify-center rounded-full border border-white/25 bg-black/25 text-[#d9e0d2] backdrop-blur-xs">
                <img src={sun} alt="" className="h-6 w-6 object-contain" />
              </span>
              <span className="text-xs leading-tight text-[#ece8de]">
                A Healthier
                <br />
                Happier You
              </span>
            </div>
          </div>

          {/* Floating Card 2: "More Energy Every Day" (Bottom Right) */}
          <div className="self-start sm:self-end">
            <div className="inline-flex items-center gap-3 rounded-2xl border border-white/60 bg-[#e7e5d8]/95 py-2.5 pr-3 pl-4 text-[#252c22] shadow-lg backdrop-blur-xs">
              {/* Mini Bar Chart Icon */}
              <div className="flex h-7 items-end gap-1 text-[#495743]">
                <span className="h-2.5 w-1 rounded-xs bg-current opacity-65" />
                <span className="h-4 w-1 rounded-xs bg-current opacity-85" />
                <span className="h-6 w-1 rounded-xs bg-current" />
              </div>

              <p className="pr-1 text-xs leading-tight font-medium text-[#293026]">
                More Energy
                <br />
                Every Day
              </p>

              <a
                href="#wellness"
                aria-label="More Energy Every Day"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1e2720] text-[#f4efe4] transition-transform hover:scale-105"
              >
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
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;