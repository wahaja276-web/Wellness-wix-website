import React from 'react';

const currentYear = new Date().getFullYear();

const Footer = () => {
  const exploreLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Wellness', href: '#wellness' },
    { name: 'Journal', href: '#journal' },
    { name: 'Contact', href: '#contact' },
  ];

  const connectLinks = [
    {
      name: 'Instagram',
      href: '#instagram',
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: '#facebook',
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H8.4v3.2h2.8V21h2.3z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: '#linkedin',
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.94 8.5H3.56V19h3.38V8.5zM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94zM20.44 13.02c0-2.77-1.48-4.06-3.45-4.06-1.59 0-2.3.87-2.7 1.49V8.5h-3.38c.04.96 0 10.5 0 10.5h3.38v-5.86c0-.31.02-.63.11-.85.25-.63.82-1.28 1.78-1.28 1.26 0 1.76.96 1.76 2.37V19h3.38v-5.98z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-[#e5dfd3] bg-[#f7f4ed] text-[#4f564b]">
      {/* Bottom-Left Botanical Leaf Artwork */}
      <img
        src="https://images.unsplash.com/photo-1509423350716-9f20460e64f5?auto=format&fit=crop&w=600&q=80"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -left-8 h-48 w-48 object-cover opacity-80 mix-blend-multiply sm:h-60 sm:w-60"
      />

      {/* Subtle Warm Arc on Bottom-Right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -bottom-24 h-64 w-64 rounded-full border border-[#c9a97e]/45 bg-[#efeae0]/70"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          
          {/* Column 1: Brand + Tagline + Circular Social Icons */}
          <div className="lg:col-span-4 lg:border-r lg:border-[#e3ddd0] lg:pr-8">
            <a href="#home" className="inline-flex items-center gap-2.5">
              {/* Botanical Sprout Mark */}
              <svg
                className="h-8 w-8 text-[#2f3d28]"
                viewBox="0 0 36 36"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 29V15" />
                <path d="M18 22C12.5 22 9 18 9 11.5C14.5 11.5 18 15.5 18 22Z" />
                <path d="M18 18C22.5 18 25.5 14.5 25.5 9C21 9 18 12.5 18 18Z" />
              </svg>
              <span className="font-serif text-2xl font-normal tracking-tight text-[#252c22]">
                Brand Name
              </span>
            </a>

            <div className="mt-2 h-1 w-7 bg-[#c9a97e]" />

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#6b7066]">
              Thoughtfully designed wellness experiences for a better everyday life.
            </p>

            {/* Circular Social Buttons */}
            <div className="mt-5 flex items-center gap-2.5">
              {connectLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  aria-label={item.name}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e6e1d5] text-[#2b3327] transition-colors hover:bg-[#2f3d28] hover:text-[#f7f4ed]"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: EXPLORE */}
          <div className="lg:col-span-3 lg:border-r lg:border-[#e3ddd0] lg:px-6">
            <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#3a4036] uppercase">
              EXPLORE
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#6b7066]">
              {exploreLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#252c22]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: CONNECT */}
          <div className="lg:col-span-2 lg:border-r lg:border-[#e3ddd0] lg:px-4">
            <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#3a4036] uppercase">
              CONNECT
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#6b7066]">
              {connectLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#252c22]"
                  >
                    <span className="text-[#3f4a39]">{item.icon}</span>
                    <span>{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: CONTACT */}
          <div className="lg:col-span-3 lg:pl-6">
            <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#3a4036] uppercase">
              CONTACT
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#6b7066]">
              <li>
                <a
                  href="mailto:hello@brandname.com"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#252c22]"
                >
                  <svg
                    className="h-4 w-4 shrink-0 text-[#3f4a39]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                  <span>hello@brandname.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+10000000000"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#252c22]"
                >
                  <svg
                    className="h-4 w-4 shrink-0 text-[#3f4a39]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                  <span>+1 000 000 0000</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#e3ddd0] pt-5 text-xs text-[#7c8177] sm:flex-row">
          <p>&copy; {currentYear} Brand Name. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <a href="#privacy" className="transition-colors hover:text-[#252c22]">
              Privacy Policy
            </a>
            <span className="text-[#c9c3b6]">|</span>
            <a href="#terms" className="transition-colors hover:text-[#252c22]">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;