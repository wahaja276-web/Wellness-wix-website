import React, { useState } from 'react';
import chat from '../assets/images/chat.png'


const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'success' | 'error'

  const bgImage =
    chat;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !trimmed.includes('@')) {
      setStatus('error');
      return;
    }

    setStatus('success');
    setEmail('');
  };

  return (
    <section
      id="newsletter"
      className="flex min-h-screen w-full items-center bg-[#fcfbf8] py-10 sm:py-14"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Rounded Sunlit Botanical Card Container */}
        <div className="relative overflow-hidden rounded-[28px] border border-[#ece6d8] bg-[#f6f2ea] px-5 py-16 shadow-[0_12px_36px_rgba(30,42,35,0.05)] sm:rounded-[34px] sm:px-10 sm:py-24 lg:py-28">
          
          {/* Background Image */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-95"
            style={{ backgroundImage: `url(${bgImage})` }}
          />

          {/* Warm Sunlight & Soft Cream Veil Overlay */}
         

          {/* Soft Left & Right Botanical Edge Accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -left-12 h-48 w-48 rounded-full bg-[#3f4e32]/15 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -bottom-12 h-52 w-52 rounded-full bg-[#3f4e32]/15 blur-2xl"
          />

          {/* Centered Content */}
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            
            {/* Small Gold Rule Accent */}
            <div className="mx-auto h-[1px] w-7 bg-[#d8c19a]" />

            {/* Editorial Serif Headline */}
            <h2 className="mt-4 font-serif text-3xl leading-[1.12] font-normal tracking-tight text-[#1a2620] sm:text-5xl lg:text-[54px]">
              Stay inspired.{' '}
              <span className="font-normal italic text-[#e5a955]">
                Live well.
              </span>
            </h2>

            {/* Subtitle */}
            <p className="mx-auto mt-3.5 max-w-md text-xs leading-relaxed text-[#646960] sm:text-[15px]">
              Join our community for thoughtful wellness ideas,
              <br className="hidden sm:inline" />
              lifestyle inspiration and updates.
            </p>

            {/* Pill Email Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto mt-8 flex max-w-md items-center justify-between gap-2 rounded-full border border-[#e7e1d5] bg-[#faf8f3]/95 p-1.5 pl-4 shadow-[0_8px_24px_rgba(26,38,32,0.06)] backdrop-blur-xs transition-all focus-within:border-[#cfc0a3] focus-within:bg-white sm:pl-5"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                {/* Mail Icon */}
                <svg
                  className="h-4 w-4 shrink-0 text-[#8b8579]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
                  <path d="M3.5 6l8.5 6.5L20.5 6" />
                </svg>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter your email address"
                  aria-label="Enter your email address"
                  className="w-full min-w-0 bg-transparent text-xs text-[#222a23] placeholder-[#9a9488] focus:outline-none sm:text-sm"
                />
              </div>

              {/* Deep Forest Olive Join Us Pill Button */}
              <button
                type="submit"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#3a492a] px-4 py-2.5 text-xs font-medium text-[#f8f5ee] shadow-2xs transition-all hover:bg-[#2d3920] active:scale-[0.98] sm:px-5 sm:py-3 sm:text-sm"
              >
                <span>Join Us</span>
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
              </button>
            </form>

            {/* Feedback Message */}
            {status === 'success' && (
              <p className="mt-3 text-xs font-medium text-[#435632] sm:text-sm">
                Welcome to LUMORA — you&rsquo;re on the list for thoughtful updates.
              </p>
            )}
            {status === 'error' && (
              <p className="mt-3 text-xs font-medium text-[#b56734] sm:text-sm">
                Please enter a valid email address.
              </p>
            )}

          </div>
        </div>

      </div>
    </section>
  );
};

export default NewsletterSection;