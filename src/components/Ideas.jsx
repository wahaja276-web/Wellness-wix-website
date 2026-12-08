import { useEffect, useRef, useState } from 'react';
import Wellnessstilllife from '../assets/images/Wellness still life.png'
import Articlephotograph from '../assets/images/Article photograph.png'
import Article from '../assets/images/Aritcle.png'
import Softfocusleaves from '../assets/images/Soft focus leaves.png'



const JournalSection = () => {
  const carouselRef = useRef(null);
  const trackRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(3);
  const [slideStep, setSlideStep] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  const articles = [
    {
      title: 'The Art of Slowing Down',
      description: 'Simple ways to create more balance in your everyday routine.',
      href: '#slowing-down',
      image:
         Wellnessstilllife,
    
    },
    {
      title: 'Building Better Habits',
      description: 'Small changes that can make a meaningful difference.',
      href: '#better-habits',
      image:
        Articlephotograph,
    
    },
    {
      title: 'A More Intentional Life',
      description: 'Thoughtful ideas for feeling more present and connected.',
      href: '#intentional-life',
      image:
        Article,
        
      icon: (
        <svg
          className="h-4 w-4 text-[#5b6f3d]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 20.5s-7.5-4.7-7.5-10.5A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.8c0 5.8-7.5 10.5-7.5 10.5z" />
        </svg>
      ),
    },
  ];

  useEffect(() => {
    const carousel = carouselRef.current;
    const track = trackRef.current;

    if (!carousel || !track) {
      return undefined;
    }

    const updateLayout = () => {
      const firstCard = track.querySelector('article');
      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;

      if (firstCard) {
        setSlideStep(firstCard.getBoundingClientRect().width + gap);
      }

      setVisibleCount(window.innerWidth >= 768 ? 3 : 1);
    };

    updateLayout();
    window.addEventListener('resize', updateLayout);

    return () => window.removeEventListener('resize', updateLayout);
  }, []);

  const moveCarousel = (direction) => {
    if (isAnimating || slideStep === 0) {
      return;
    }

    setIsAnimating(true);
    setCurrentIndex((index) => index + direction);
  };

  const handleTrackTransitionEnd = (event) => {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') {
      return;
    }

    setIsAnimating(false);

    if (currentIndex <= 2 || currentIndex >= 6) {
      setCurrentIndex(3);
    }
  };

  const slides = [...articles, ...articles, ...articles];

  const leafAccent =
    'https://images.unsplash.com/photo-1509423350716-9f20460e64f5?auto=format&fit=crop&w=700&q=80';

  return (
    <section
      id="journal"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#f8f5ee] py-12 sm:py-16"
    >
      {/* Top-Right Subtle Botanical Leaf Accent */}
      <img
        src={leafAccent}
        alt="src/assets/images/Soft focus leaves.png"
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-0 h-28 w-56 object-cover opacity-55 mix-blend-multiply sm:h-32 sm:w-72"
      />

      {/* Bottom-Left Subtle Botanical Leaf Accent */}
      <img
        src={leafAccent}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 left-0 h-28 w-56 rotate-180 object-cover opacity-55 mix-blend-multiply sm:h-32 sm:w-72"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Centered Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span className="h-[1px] w-7 bg-[#d8cbb6]" />
            <span className="text-[11px] font-medium tracking-[0.18em] text-[#8d8476] uppercase">
              INSPIRE YOUR WELL-BEING
            </span>
          </div>

          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#1e2a23] sm:text-4xl lg:text-[46px]">
            Ideas for{' '}
            <span className="font-normal italic text-[#e5ab58]">living well.</span>
          </h2>
        </div>

        <div
          ref={carouselRef}
          className="mt-10 overflow-hidden"
        >
          <div
            ref={trackRef}
            className="flex w-full gap-6 lg:gap-7"
            style={{
              transform: `translateX(-${currentIndex * slideStep}px)`,
              transition: isAnimating
                ? 'transform 1000ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'none',
            }}
            onTransitionEnd={handleTrackTransitionEnd}
          >
            {slides.map((item, index) => {
              const isVisible =
                index >= currentIndex && index < currentIndex + visibleCount;

              return (
                <article
                  key={`${item.title}-${index}`}
                  aria-hidden={!isVisible}
                  inert={!isVisible}
                  className="group flex w-full min-w-0 shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-[#ece6d9] bg-[#fcfaf5] shadow-[0_8px_28px_rgba(30,42,35,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(30,42,35,0.08)] md:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-3.5rem)/3)]"
                >
              <div>
                {/* Top Photo with Top-Left Circular Badge */}
                <div className="relative h-52 w-full overflow-hidden sm:h-56">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex translate-y-full flex-col justify-end bg-gradient-to-t from-[#1f2922]/95 via-[#1f2922]/75 to-transparent p-6 text-white transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0 motion-reduce:transition-none"
                  >
                    <span className="text-[10px] font-medium tracking-[0.2em] text-[#e2d3b8]">
                      WELLNESS JOURNAL
                    </span>
                    <p className="mt-2 font-serif text-lg">{item.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/80">
                      {item.description}
                    </p>
                    <span className="mt-4 text-xs font-medium">
                      Read article
                    </span>
                  </div>
                </div>

                {/* Card Text Body */}
                <div className="px-6 pt-6">
                  <h3 className="font-serif text-2xl font-normal text-[#1f2922]">
                    {item.title}
                  </h3>

                  {/* Short Gold Divider */}
                  <div className="my-3 h-[1px] w-7 bg-[#dec296]" />

                  <p className="text-sm leading-relaxed text-[#757970]">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Bottom-Left Circular Arrow Button */}
              <div className="px-6 pt-6 pb-6">
                <a
                  href={item.href}
                  aria-label={`Read more about ${item.title}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#e4e7dc] text-[#5e6b4b] transition-colors group-hover:bg-[#1f2821] group-hover:text-white"
                >
                  <svg
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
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
                </a>
              </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => moveCarousel(-1)}
            aria-label="Show previous idea"
            disabled={isAnimating || slideStep === 0}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1f2821] text-white transition-colors hover:bg-[#5e6b4b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e6b4b] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <svg
              className="h-4 w-4 rotate-180"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => moveCarousel(1)}
            aria-label="Show next idea"
            disabled={isAnimating || slideStep === 0}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1f2821] text-white transition-colors hover:bg-[#5e6b4b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e6b4b] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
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

export default JournalSection;