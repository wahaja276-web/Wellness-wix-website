import { useState } from 'react';
import servicePhotograph from '../assets/images/Service photograph.png';
import A from '../assets/images/A.png';
import BB from '../assets/images/BB.png';
import CC from '../assets/images/CC.png';
import ServiceIcon from '../assets/images/Service symbol.png';
import SS from '../assets/images/SS.png';
import sun from '../assets/images/sun.png';
import rriver from '../assets/images/rriver.png';
import './Services.css';

const ServicesSection = () => {
  const [flippedService, setFlippedService] = useState(null);

  const services = [
    {
      number: '01',
      title: 'Wellness',
      description:
        'Personalized experiences designed to support a healthier, more balanced lifestyle.',
      href: '#wellness',
      image: servicePhotograph,
      serviceIcon: ServiceIcon,
    },
    {
      number: '02',
      title: 'Lifestyle',
      description:
        'Thoughtful solutions that fit naturally into your everyday routine.',
      href: '#lifestyle',
      image: A,
      serviceIcon: SS,
    },
    {
      number: '03',
      title: 'Guidance',
      description:
        'Clear, practical support to help you make better choices with confidence.',
      href: '#guidance',
      image:
        BB,
      serviceIcon: sun,
    },
    {
      number: '04',
      title: 'Experiences',
      description:
        'Meaningful wellness experiences designed to inspire, restore and reconnect.',
      href: '#experiences',
      image:
        CC,
      serviceIcon: rriver,
    },
  ];

  const renderServiceCards = (isDuplicate = false) =>
    services.map((service) => {
      const isFlipped = flippedService === service.number;

      return (
      <article
        key={`${isDuplicate ? 'duplicate-' : ''}${service.number}`}
        className={`services-card group${isFlipped ? ' is-flipped' : ''}`}
        onMouseEnter={() => setFlippedService(service.number)}
        onMouseLeave={() => setFlippedService(null)}
      >
        <div className="services-card__inner">
          <div
            className="services-card__face services-card__front"
            aria-hidden={isFlipped}
            inert={isFlipped}
          >
            <div className="h-36 w-full overflow-hidden sm:h-40">
              <img
                src={service.image}
                alt={service.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-4 pb-14 sm:p-5 sm:pb-14">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E6E8D9] p-1.5">
                    <img
                      src={service.serviceIcon}
                      alt=""
                      aria-hidden="true"
                      className="h-5 w-5 object-contain"
                    />
                  </span>
                  <span className="font-serif text-sm font-medium text-[#d8b37c]">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-3.5 font-serif text-xl font-medium text-[#242b21]">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#73786e]">
                  {service.description}
                </p>
              </div>

            </div>
          </div>

          <div
            className="services-card__face services-card__back"
            aria-hidden={!isFlipped}
            inert={!isFlipped}
          >
            <img
              src={service.serviceIcon}
              alt=""
              className="mb-5 h-12 w-12 rounded-full bg-white/10 p-3 object-contain"
            />
            <span className="text-xs tracking-[0.2em] text-[#e2d3b8]">
              SERVICE {service.number}
            </span>
            <h3 className="mt-3 font-serif text-2xl">{service.title}</h3>
            <p className="mt-3 max-w-[24ch] text-sm leading-relaxed text-white/80">
              {service.description}
            </p>
            <a
              href={service.href}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium"
            >
              Explore service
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
        <button
          type="button"
          className="services-card__toggle"
          aria-label={isFlipped ? `Show ${service.title} card front` : `Show ${service.title} details`}
          aria-pressed={isFlipped}
          onClick={() =>
            setFlippedService(isFlipped ? null : service.number)
          }
        >
          {isFlipped ? 'Back' : 'Details'}
        </button>
      </article>
      );
    });

  return (
    <section
      id="services"
      className="flex min-h-screen w-full items-center bg-[#fcfbf8] py-10 sm:py-12"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 lg:px-8">

        {/* Top Centered Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span className="h-[1px] w-7 bg-[#d7ccb8]" />
            <span className="text-[11px] font-medium tracking-[0.18em] text-[#8d8577] uppercase">
              WHAT WE OFFER
            </span>
          </div>

          <h2 className="mt-2.5 font-serif text-3xl font-semibold tracking-tight text-[#252c22] sm:text-4xl lg:text-[40px]">
            Designed around your{' '}
            <span className="font-normal italic text-[#e3a857]">well-being.</span>
          </h2>

          <p className="mt-2.5 text-xs leading-relaxed text-[#757870] sm:text-sm">
            Explore a thoughtful approach to wellness built around what matters most &mdash;
            <br className="hidden sm:inline" />
            your lifestyle, your goals and your everyday experience.
          </p>
        </div>

        <div
          className="services-marquee"
          role="region"
          aria-label="Our services"
          tabIndex={0}
        >
          <div className="services-marquee__track">
            <div className="services-marquee__group">
              {renderServiceCards()}
            </div>
            <div
              className="services-marquee__group services-marquee__group--duplicate"
              aria-hidden="true"
              inert
            >
              {renderServiceCards(true)}
            </div>
          </div>
        </div>

        {/* Bottom Centered CTA Button */}
        <div className="flex justify-center pt-1">
          <a
            href="#all-services"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#f4c687] to-[#e9ae67] py-1.5 pr-1.5 pl-5 text-xs font-medium text-[#1e261f] shadow-sm transition-all hover:brightness-105 sm:text-sm"
          >
            <span>Explore All Services</span>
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
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;