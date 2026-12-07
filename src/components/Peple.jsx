import React, { useRef, useState } from 'react';
import Article from '../assets/images/Aritcle.png'


const TestimonialsSection = () => {
  const scrollContainerRef = useRef(null);
  const [startIndex, setStartIndex] = useState(0);
  const [activeId, setActiveId] = useState(2);

  const testimonials = [
    {
      id: 1,
      quote:
        'A beautifully thoughtful experience that made wellness feel simple, natural and genuinely enjoyable.',
      name: 'Emma R.',
      role: 'CLIENT',
      cardBg: 'bg-[#f8f5ee]',
      quoteBadge: 'bg-[#c5cbb8] text-white',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 2,
      quote:
        'Small, meaningful changes that have made a real difference in my everyday life. I feel more balanced and energized.',
      name: 'Sophia L.',
      role: 'CLIENT',
      cardBg: 'bg-[#eff1e8]',
      quoteBadge: 'bg-[#949e82] text-white',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 3,
      quote:
        'An intentional, calming experience that fits beautifully into my life. It’s exactly what I needed.',
      name: 'Daniel K.',
      role: 'CLIENT',
      cardBg: 'bg-[#f8f5ee]',
      quoteBadge: 'bg-[#c5cbb8] text-white',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    },
  ];

  const total = testimonials.length;

  // Har step par sequence ko left-to-right loop mein rotate karta hai
  const orderedTestimonials = Array.from({ length: total }, (_, offset) => {
    return testimonials[(startIndex + offset) % total];
  });

  // Smooth horizontal scroll helper
  const animateHorizontalScroll = (direction = 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const isDesktop = window.innerWidth >= 1024;
    const stepSize = isDesktop
      ? container.clientWidth / 3 + 6
      : container.clientWidth;

    const maxScrollLeft = container.scrollWidth - container.clientWidth;
    if (maxScrollLeft <= 0) return;

    const targetLeft =
      direction === 'left'
        ? Math.max(0, container.scrollLeft - stepSize)
        : Math.min(maxScrollLeft, container.scrollLeft + stepSize);

    container.scrollTo({
      left: targetLeft,
      behavior: 'smooth',
    });

    // End par pohnchne ke baad wapas start se smooth scroll
    if (direction === 'right' && container.scrollLeft + stepSize >= maxScrollLeft - 4) {
      setTimeout(() => {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      }, 360);
    }
  };

  // Card click karne par left-to-right loop rotate + smooth scroll
  const handleCardClick = (item) => {
    setActiveId(item.id);
    setStartIndex((prev) => (prev + 1) % total);
    animateHorizontalScroll('right');
  };

  // Arrow buttons se left / right smooth scroll aur loop
  const handleArrowStep = (direction) => {
    setStartIndex((prev) =>
      direction === 'left' ? (prev - 1 + total) % total : (prev + 1) % total
    );
    animateHorizontalScroll(direction);
  };

  return (
    <section
      id="testimonials"
      className="flex min-h-screen w-full items-center bg-[#fcfbf8] py-12 sm:py-16"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Centered Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span className="h-[1px] w-7 bg-[#d8cbb6]" />
            <span className="text-[11px] font-medium tracking-[0.18em] text-[#8d8476] uppercase">
              WHAT PEOPLE SAY
            </span>
          </div>

          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#1e2a23] sm:text-4xl lg:text-[46px]">
            A difference{' '}
            <span className="font-normal italic text-[#e5ab58]">
              you can feel.
            </span>
          </h2>
        </div>

        {/* Smooth Scrollable Row: 1 card per screen on mobile/sm, 3 cards in row on lg */}
        <div
          ref={scrollContainerRef}
          className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:gap-5 lg:pb-2"
        >
          {orderedTestimonials.map((item) => {
            const isSelected = activeId === item.id;

            return (
              <article
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => handleCardClick(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(item);
                  }
                }}
                className={`group relative flex w-full shrink-0 snap-center cursor-pointer flex-col justify-between overflow-hidden rounded-3xl ${item.cardBg} p-7 text-left shadow-[0_8px_28px_rgba(30,42,35,0.04)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(30,42,35,0.08)] lg:w-[calc((100%-2.5rem)/3)] ${
                  isSelected ? 'ring-1 ring-[#d8c49e]' : 'ring-1 ring-[#efe9dd]'
                }`}
              >
                {/* Right Side Decorative Thin Curve */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 h-full w-28 text-[#d8be96]/45"
                  viewBox="0 0 120 320"
                  fill="none"
                >
                  <path
                    d="M95 -10C45 65 115 145 65 225C35 270 55 305 78 330"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>

                <div className="relative z-10">
                  {/* Top Quote Badge */}
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full font-serif text-xl leading-none ${item.quoteBadge}`}
                  >
                    &ldquo;
                  </div>

                  {/* Quote Copy */}
                  <blockquote className="mt-5 font-serif text-lg leading-relaxed font-normal text-[#232b24] sm:text-xl">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>

                  {/* 5 Star Rating */}
                  <div
                    aria-label="5 out of 5 stars"
                    className="mt-5 flex items-center gap-1 text-[#d7a463]"
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <svg
                        key={idx}
                        className="h-4 w-4 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>

                {/* Client Avatar + Name + Role */}
                <div className="relative z-10 mt-6 flex items-center gap-3.5 pt-1">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-white/80"
                  />
                  <div>
                    <p className="font-serif text-base font-medium text-[#212922]">
                      {item.name}
                    </p>
                    <p className="text-[10px] font-medium tracking-[0.16em] text-[#858980] uppercase">
                      {item.role}
                    </p>
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 flex -translate-x-full flex-col justify-center bg-gradient-to-br from-[#354435] to-[#1f2821] p-7 text-left text-white transition-transform duration-1000 ease-out group-hover:translate-x-0 group-focus-within:translate-x-0 motion-reduce:transition-none"
                >
                  <span className="text-[10px] font-medium tracking-[0.2em] text-[#e2d3b8]">
                    CLIENT STORY
                  </span>
                  <p className="mt-4 font-serif text-lg leading-relaxed sm:text-xl">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <p className="mt-5 font-serif text-base font-medium">
                    {item.name}
                  </p>
                  <p className="text-[10px] tracking-[0.16em] text-white/70 uppercase">
                    {item.role}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Left / Right Navigation Buttons */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => handleArrowStep('left')}
            aria-label="Previous testimonials"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ebe5d8] bg-[#fcfaf5] text-[#6d7368] shadow-2xs transition-all hover:border-[#d5c6ab] hover:bg-white hover:text-[#212922] active:scale-95"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => handleArrowStep('right')}
            aria-label="Next testimonials"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ebe5d8] bg-[#fcfaf5] text-[#6d7368] shadow-2xs transition-all hover:border-[#d5c6ab] hover:bg-white hover:text-[#212922] active:scale-95"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;