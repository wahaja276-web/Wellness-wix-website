import React, { useState } from 'react';
import lotusMark from '../../assets/images/Lotus mark.png';

const Header = () => {
  const [activeLink, setActiveLink] = useState('Home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Wellness', href: '#wellness' },
    { name: 'Journal', href: '#journal' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-4 z-50 mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8">
      {/* Exact Image Style: Olive-to-Warm-Beige Frosted Glass Pill */}
      <div className="rounded-full border border-white/25 bg-gradient-to-r from-[#2e3a2d]/60 via-[#5a634e]/45 to-[#c8bda8]/45 px-4 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-md sm:px-6">
        <div className="flex h-12 items-center justify-between gap-4">
          
          {/* Left: Botanical Logo + LUMORA */}
          <a
            href="#home"
            onClick={() => setActiveLink('Home')}
            className="flex shrink-0 items-center gap-2.5"
          >
            <img src={lotusMark} alt="" />
            <span className="text-lg font-normal tracking-[0.06em] text-[#f3f0e8] uppercase sm:text-xl">
              LUMORA
            </span>
          </a>

          {/* Center-Right: Desktop Nav Links */}
          <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navLinks.map((link) => {
              const isActive = activeLink === link.name;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveLink(link.name)}
                  className={`relative py-1 text-sm font-normal transition-colors ${
                    isActive
                      ? 'text-[#e0aa6e]'
                      : 'text-[#f0ede4]/90 hover:text-[#e0aa6e]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute right-0 -bottom-0.5 left-0 flex items-center justify-center">
                      <span className="h-[2px] w-full bg-[#e0aa6e]/85" />
                      
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Get Started Pill Button */}
          <div className="hidden items-center md:flex">
            <a
              href="#get-started"
              className="group inline-flex items-center gap-3 rounded-full bg-[#f4efe4] py-1 pr-1 pl-4 text-sm font-medium text-[#1b2822] shadow-sm transition-all hover:bg-white"
            >
              <span>Get Started</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#182620] text-[#f4efe4] transition-transform duration-200 group-hover:translate-x-0.5">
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

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/15 text-[#f4f1ea] transition hover:bg-white/10"
            >
              {isMobileMenuOpen ? (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`mt-2 grid transition-[grid-template-rows] duration-700 ease-out motion-reduce:transition-none md:hidden ${
          isMobileMenuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div
            id="mobile-navigation"
            aria-hidden={!isMobileMenuOpen}
            inert={!isMobileMenuOpen}
            className={`ml-auto w-full max-w-sm rounded-3xl border border-white/25 bg-gradient-to-b from-[#2e3a2d]/90 to-[#4a5340]/90 p-4 text-[#f4f1ea] shadow-xl backdrop-blur-md transition-transform duration-700 ease-out motion-reduce:transition-none ${
              isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <nav className="flex flex-col space-y-2" aria-label="Mobile navigation">
              {navLinks.map((link, index) => {
                const isActive = activeLink === link.name;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => {
                      setActiveLink(link.name);
                      setIsMobileMenuOpen(false);
                    }}
                    style={{
                      transitionDelay: isMobileMenuOpen ? `${index * 120}ms` : '0ms',
                    }}
                    className={`rounded-xl px-3.5 py-2 text-sm transition-[transform,opacity,background-color,color] duration-700 ease-out motion-reduce:transition-none ${
                      isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                    } ${
                      isActive
                        ? 'bg-white/15 font-medium text-[#e0aa6e]'
                        : 'text-[#e8e5dc] hover:bg-white/10 hover:text-[#e0aa6e]'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 border-t border-white/15 pt-4">
              <a
                href="#get-started"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  transitionDelay: isMobileMenuOpen
                    ? `${navLinks.length * 120}ms`
                    : '0ms',
                }}
                className={`flex items-center justify-between rounded-full bg-[#f4efe4] py-1.5 pr-1.5 pl-4 text-sm font-medium text-[#1b2822] transition-[transform,opacity] duration-700 ease-out motion-reduce:transition-none ${
                  isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                }`}
              >
                <span>Get Started</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#182620] text-[#f4efe4]">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;