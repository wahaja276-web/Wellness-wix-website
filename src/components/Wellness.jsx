import React, { useRef, useState } from 'react';
import Botanicalartwork from '../assets/images/Botanical artwork.png'
import Photographiccomposition from '../assets/images/Photographic composition.png'
import Composition from '../assets/images/Composition.png'
import Compostions from '../assets/images/Compostions.png'

const WhyUsSection = () => {
  const cardsContainerRef = useRef(null);
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  const cards = [
    {
      number: '01',
      titleLine1: 'Personal',
      titleLine2: 'Approach',
      description: 'Your needs come first.',
      href: '#personal-approach',
      bgTint: 'bg-[#FAF7F1]',
      numberColor: 'text-[#b7c09b]',
      arrowBg: 'bg-[#e3e6d5] text-[#495538] group-hover:bg-[#3a472b] group-hover:text-white',
      dividerColor: 'bg-[#d8c49e]',
      artwork:
        Botanicalartwork,
      icon: (
        <svg
          className="h-6 w-6 text-[#4d5b3b]"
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
      ),
    },
    {
      number: '02',
      titleLine1: 'Thoughtfully',
      titleLine2: 'Designed',
      description: 'Every detail has a purpose.',
      href: '#thoughtfully-designed',
      bgTint: 'bg-[#fbf4ea]',
      numberColor: 'text-[#d9b682]',
      arrowBg: 'bg-[#f4e4ce] text-[#b47b3c] group-hover:bg-[#9f682d] group-hover:text-white',
      dividerColor: 'bg-[#e3b97b]',
      artwork:
        Photographiccomposition ,
      icon: (
        <svg
          className="h-6 w-6 text-[#b27739]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 17C5 10.5 10.5 6 19 6C19 14.5 14.5 19 8 19H5V17Z" />
          <path d="M6 18L16 8" />
        </svg>
      ),
    },
    {
      number: '03',
      titleLine1: 'Quality',
      titleLine2: 'First',
      description: 'A higher standard across every experience.',
      href: '#quality-first',
      bgTint: 'bg-[#f6f4ee]',
      numberColor: 'text-[#a5b586]',
      arrowBg: 'bg-[#e2e7d6] text-[#4b5c38] group-hover:bg-[#3a472b] group-hover:text-white',
      dividerColor: 'bg-[#d5c19c]',
      artwork:
        Composition ,
      icon: (
        <svg
          className="h-6 w-6 text-[#4c5c39]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6l1.4 1.4m10 10l1.4 1.4m0-12.8L17 7m-10 10l-1.4 1.4" />
        </svg>
      ),
    },
    {
      number: '04',
      titleLine1: 'Built',
      titleLine2: 'Around You',
      description: 'Wellness that fits your real life.',
      href: '#built-around-you',
      bgTint: 'bg-[#fbf4ea]',
      numberColor: 'text-[#dcb884]',
      arrowBg: 'bg-[#f4e4ce] text-[#b47b3c] group-hover:bg-[#9f682d] group-hover:text-white',
      dividerColor: 'bg-[#e3b97b]',
      artwork:
        Compostions,
      icon: (
        <svg
          className="h-6 w-6 text-[#b27739]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 20.5s-7.5-4.7-7.5-10.5A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.8c0 5.8-7.5 10.5-7.5 10.5z" />
        </svg>
      ),
    },
  ];

  const updateActiveCard = () => {
    const container = cardsContainerRef.current;
    const firstCard = container?.querySelector('article');

    if (!container || !firstCard) {
      return;
    }

    const gap = Number.parseFloat(window.getComputedStyle(container).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    const index = Math.round(container.scrollLeft / step);

    setActiveCardIndex(Math.min(index, cards.length - 1));
  };

  const scrollToCard = (index) => {
    const container = cardsContainerRef.current;
    const firstCard = container?.querySelector('article');

    if (!container || !firstCard) {
      return;
    }

    const gap = Number.parseFloat(window.getComputedStyle(container).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;

    container.scrollTo({ left: index * step, behavior: 'smooth' });
  };

  return (
    <section
      id="why-us"
      className="flex min-h-screen w-full items-center bg-[#fcfbf8] py-12 sm:py-14 opacity-100"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span className="h-[1px] w-7 bg-[#d8cbb6]" />
            <span className="text-[11px] font-medium tracking-[0.18em] text-[#8d8476] uppercase">
              WHY US
            </span>
          </div>

          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#232a20] sm:text-4xl lg:text-[46px]">
            Simple. Thoughtful.{' '}
            <span className="font-normal italic text-[#4d5b39]">Personal.</span>
          </h2>

          <p className="mt-2.5 text-xs leading-relaxed text-[#767a72] sm:text-sm">
            We&rsquo;re here to make wellness feel effortless, meaningful and truly personal &mdash;
            <br className="hidden sm:inline" />
            with experiences designed around you.
          </p>
        </div>

        <div
          ref={cardsContainerRef}
          onScroll={updateActiveCard}
          role="region"
          aria-label="Why choose us"
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:overflow-visible sm:snap-none lg:grid-cols-4 lg:gap-6"
        >
          {cards.map((card) => (
            <article
              key={card.number}
              className={`group transform-gpu [transform-style:preserve-3d] flex w-full shrink-0 snap-center flex-col justify-between overflow-hidden rounded-3xl ${card.bgTint} border border-[#efe9dd] shadow-[0_6px_24px_rgba(35,42,32,0.04)] transition-[transform,box-shadow] duration-500 ease-out hover:[transform:perspective(1000px)_rotateX(4deg)_rotateY(-5deg)_translateY(-6px)] focus-within:[transform:perspective(1000px)_rotateX(4deg)_rotateY(-5deg)_translateY(-6px)] active:[transform:perspective(1000px)_rotateX(2deg)_rotateY(-2deg)] hover:shadow-[0_18px_36px_rgba(35,42,32,0.12)] focus-within:shadow-[0_18px_36px_rgba(35,42,32,0.12)] motion-reduce:transition-none motion-reduce:hover:transform-none motion-reduce:focus-within:transform-none sm:w-auto`}
            >
              <div>
                {/* Top Botanical Artwork Area with Frosted Icon Box & Index Number */}
                <div className="relative h-44 w-full overflow-hidden rounded-b-3xl bg-[#f3efe5] sm:h-48">
                  <img
                    src={card.artwork}
                    alt={`${card.titleLine1} ${card.titleLine2}`}
                    className="h-full w-full object-cover  object-fill opacity-100 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-[#f8f5ee]/55 via-[#f8f5ee]/25 to-transparent"
                  />

                  {/* Top-Right Number (01 - 04) */}
                  <span
                    className={`absolute top-3.5 right-4 font-serif text-xl font-medium ${card.numberColor}`}
                  >
                    {card.number}
                  </span>

                  {/* Frosted Rounded Icon Tile */}
                  <div className="relative z-10 flex h-full items-center pl-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/75 bg-white/65 shadow-sm backdrop-blur-md">
                      {card.icon}
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="px-5 pt-5">
                  <h3 className="font-serif text-2xl leading-[1.15] font-medium text-[#22291f]">
                    {card.titleLine1}
                    <br />
                    {card.titleLine2}
                  </h3>

                  <div className={`my-3 h-[1px] w-7 ${card.dividerColor}`} />

                  <p className="text-xs leading-relaxed text-[#757970] sm:text-sm">
                    {card.description}
                  </p>
                </div>
              </div>

              {/* Bottom Left Circular Arrow */}
              <div className="px-5 pt-6 pb-5">
                <a
                  href={card.href}
                  aria-label={`Learn more about ${card.titleLine1} ${card.titleLine2}`}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors ${card.arrowBg}`}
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
          ))}
        </div>

        <div
          className="mt-5 flex justify-center gap-2.5 sm:hidden"
          role="group"
          aria-label="Card navigation"
        >
          {cards.map((card, index) => (
            <button
              key={card.number}
              type="button"
              onClick={() => scrollToCard(index)}
              aria-label={`Show card ${index + 1} of ${cards.length}`}
              aria-current={activeCardIndex === index ? 'true' : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeCardIndex === index ? 'w-6 bg-[#68744f]' : 'w-2 bg-[#d5cfbf]'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyUsSection;