import React from 'react';
import Wellnessillustration from '../assets/images/Wellness illustration.png'
import Welltion from '../assets/images/Welltion.png'
import wellnes from '../assets/images/wellnes.png'
import illustra from '../assets/images/illustra.png'

const HowItWorksSection = () => {
  const steps = [
    {
      
      title: 'Discover',
      description: 'Explore our approach and find what feels right for you.',
      image:
        Wellnessillustration,
      visual: (
        <div className="relative flex h-full w-full items-center justify-center animate-spin">
          {/* Magnifying Glass + Leaf Accent */}
         
        </div>
      ),
    },
    {
      
      title: 'Choose',
      description: 'Select the experience or service that matches your needs.',
     
      image:
        Welltion,
      visual: (
        <div className="relative flex h-full w-full items-center justify-center">
          <div className="flex items-center gap-1">
            {/* Soft Checklist Card */}
           
            {/* Botanical Sprig */}
           
          </div>
        </div>
      ),
    },
    {
      
      title: 'Experience',
      description: 'Begin your journey with thoughtful support along the way.',
     
      image:
        wellnes,
      visual: (
        <div className="relative flex h-full w-full items-center justify-center">
        
        </div>
      ),
    },
    {
      
      title: 'Thrive',
      description:
        'Build meaningful habits that support your everyday well-being.',
      
      image:
        illustra,
      visual: (
        <div className="relative flex h-full w-full items-center justify-center">
         
         
    
        </div>
      ),
    },
  ];

  return (
    <section
      id="how-it-works"
      className="flex min-h-screen w-full items-center bg-[#fcfbf8] py-12 sm:py-16"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Centered Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span className="h-[1px] w-7 bg-[#d8cbb6]" />
            <span className="text-[11px] font-medium tracking-[0.18em] text-[#8d8476] uppercase">
              HOW IT WORKS
            </span>
          </div>

          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#1e2a23] sm:text-4xl lg:text-[46px]">
            Your journey{' '}
            <span className="font-normal italic text-[#e5ab58]">starts here.</span>
          </h2>
        </div>

        {/* 4 Steps Grid with Curved Wave Connectors on Desktop */}
        <div className="relative mt-14 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={step.title}
              tabIndex={0}
              className="group relative flex flex-col items-center rounded-3xl transition-transform duration-300 ease-out hover:-translate-y-2 focus-visible:-translate-y-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#68744f] motion-reduce:transition-none"
            >
              
              {/* Curved Connecting Arc Between Desktop Cards */}
              {index < steps.length - 1 && (
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute top-14 -right-7 z-0 hidden h-16 w-12 text-[#cdb694]/95 lg:block"
                  viewBox="0 0 48 64"
                  fill="none"
                >
                  <path
                    d="M2 22C18 4 30 46 46 28"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
              )}

              {/* Overlapping Circular Visual Badge */}
              <div className="relative z-10 -mb-14 flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-[#fcfbf8] bg-[#f7f4ec] shadow-md">
                <img
                  src={step.image}
                  alt={step.title}
                  className="h-full w-full object-cover object-center opacity-100"
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-6 ${step.ringTint}`}
                />

                {/* Top Step Number Pill (01 - 04) */}
                <span
                  className={`absolute top-2.5  flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-medium shadow-2xs ${step.badgeBg}`}
                >
                  {step.number}
                </span>

                {/* Center Illustration / Icon */}
                <div className="relative z-20 mt-3">{step.visual}</div>
              </div>

              {/* Rounded Card Body */}
              <div className="flex w-full flex-1 flex-col items-center rounded-3xl border border-[#efebe1] bg-white px-5 pt-18 pb-7 text-center shadow-[0_8px_28px_rgba(30,42,35,0.04)] transition-shadow duration-300 group-hover:shadow-[0_14px_32px_rgba(30,42,35,0.08)] group-focus-visible:shadow-[0_14px_32px_rgba(30,42,35,0.08)]">
                <h3 className="font-serif text-xl font-medium text-[#202b24] sm:text-2xl">
                  {step.title}
                </h3>

                {/* Short Gold Accent Line */}
                <div className="my-2.5 h-[1px] w-6 bg-[#dec296]" />

                <p className="max-w-[210px] text-xs leading-relaxed text-[#777b72] sm:text-[13px]">
                  {step.description}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorksSection;