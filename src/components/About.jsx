import React, { useState } from 'react';
import origin from '../assets/images/origin.png'
import icone from '../assets/images/icones.png'
import Icondisc from '../assets/images/Icon disc.png'
import icon from '../assets/images/icon.png'


const ApproachSection = () => {
  const [isStoryOpen, setIsStoryOpen] = useState(false);

  const mainImage =
    origin;
  const insetImage =
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80';

  const pillars = [
    {
      title: 'Holistic Living',
      subtitle: 'Mind, body and lifestyle in harmony.',
      circleBg: 'bg-[#f1efe8]',
      iconColor: 'text-[#6f8645]',
      icone: icone,
    },
    {
      title: 'Meaningful Choices',
      subtitle: 'Simple steps for real change.',
      circleBg: 'bg-[#f8e7d2]',
      iconColor: 'text-[#d88b43]',
       icone: Icondisc,
    },
    {
      title: 'A Healthier You',
      subtitle: 'More energy, more balance, everyday.',
      circleBg: 'bg-[#E7E7DA]',
      iconColor: 'text-[#6c8542]',
      icone: icon
      
      
    
    },
  ];

  return (
    <section
      id="about"
      className="flex min-h-screen w-full items-center bg-[#FEFDF5] py-10 sm:py-12 lg:py-0"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">

          {/* Left Column: Approach Copy + CTAs + 3 Pillars */}
          <div className="lg:col-span-6 lg:py-10 lg:pr-4">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5">
              <span className="h-[1px] w-7 bg-[#d8cbb6]" />
              <span className="text-[11px] font-medium tracking-[0.18em] text-[#8d8476] uppercase">
                OUR APPROACH
              </span>
            </div>

            {/* Serif Headline */}
            <h2 className="mt-3 font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-[#232a20] sm:text-5xl lg:text-[52px]">
              Wellness,
              <br />
              <span className="font-normal italic text-[#e3a755]">
                thoughtfully
              </span>{' '}
              reimagined.
            </h2>

            {/* Description */}
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#71756c] sm:text-[15px]">
              We believe feeling your best starts with simple, meaningful
              choices. Our approach brings together thoughtful experiences,
              expert guidance and a deeper understanding of everyday
              well-being.
            </p>

            {/* Primary Pill CTA + Watch Our Story */}
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a
                href="#services"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#f4c586] to-[#e8ab63] py-1.5 pr-1.5 pl-5 text-sm font-medium text-[#1e261f] shadow-sm transition-all hover:brightness-105"
              >
                <span>Discover More</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1e2720] text-[#f5f0e6] transition-transform duration-200 group-hover:translate-x-0.5">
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
                onClick={() => setIsStoryOpen(true)}
                className="group inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.06em] text-[#6d7268] uppercase transition-colors hover:text-[#232a20]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dfd8c9] bg-[#f4efe4] text-[#4d5646] transition-colors group-hover:border-[#c8b99e] group-hover:bg-white">
                  <svg className="ml-0.5 h-3 w-3 fill-current" viewBox="0 0 12 12">
                    <path d="M3 2.2v7.6a.6.6 0 00.9.52l6.4-3.8a.6.6 0 000-1.04L3.9 1.68A.6.6 0 003 2.2z" />
                  </svg>
                </span>
                <span>WATCH OUR STORY</span>
              </button>
            </div>

            {/* Bottom 3 Pillars with Vertical Dividers */}
            <div className="mt-9 grid grid-cols-1 divide-y divide-[#e8e2d5] border-t border-[#ece7dc] pt-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {pillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className={`flex flex-col items-center text-center py-4 sm:py-0 ${idx === 0 ? 'sm:pr-4' : idx === 1 ? 'sm:px-4' : 'sm:pl-4'
                    }`}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${pillar.circleBg} ${pillar.iconColor}`}
                  >
                    <img
                      src={pillar.icone}
                      alt={pillar.title}
                      className="h-10 w-10 object-contain p-1"
                    />
                  </span>
                  <h3 className="mt-3 text-xs font-semibold text-[#262d23] sm:text-sm">
                    {pillar.title}
                  </h3>
                  
                  
                  <p className="mt-1 text-[11px] leading-snug text-[#7d8278]">
                    {pillar.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Arched Photo + Frosted Glass Cards */}
          <div className="relative lg:col-span-6">
            {/* Olive Accent Curve on Bottom-Right Edge */}


            {/* Main Image Container with Top-Left Arch */}
            <div className="relative overflow-hidden rounded-tl-[180px] rounded-tr-2xl rounded-br-2xl rounded-bl-2xl shadow-lg sm:rounded-tl-[220px]">
              <img
                src={mainImage}
                alt="Peaceful wellness space overlooking coastal horizon"
                className="h-[460px] w-full object-cover sm:h-[540px] lg:h-[620px]"
              />


              {/* Top-Center Frosted Card: "A More Balanced You" */}

            </div>


          </div>

        </div>
      </div>

      {/* Optional Story Modal when "WATCH OUR STORY" is clicked */}
      {isStoryOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setIsStoryOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#e6e0d3] bg-[#fcfaf5] p-6 text-[#232a20] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#e8e2d5] pb-3">
              <h3 className="font-serif text-xl font-medium">Our Story</h3>
              <button
                type="button"
                onClick={() => setIsStoryOpen(false)}
                aria-label="Close modal"
                className="rounded-full p-1.5 text-[#6b7066] hover:bg-black/5 hover:text-[#232a20]"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#6b7066]">
              Yahan aap apni brand story video  add kar sakte hain taake visitors ko aapke wellness approach ka clear overview mil sake.
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default ApproachSection;