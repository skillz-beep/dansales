"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    image: "/dansales-hero.webp",
    portrait: false,
    eyebrow: "WELCOME TO DANSales",
    title: "FIND YOUR",
    highlight: "PERFECT DRIVE.",
    description:
      "Discover quality new and used vehicles. Your next journey starts with the right choice.",
  },
  {
    image: "/hero-interior-1.webp",
    portrait: true,
    eyebrow: "EXPERIENCE LUXURY",
    title: "LUXURY IN",
    highlight: "EVERY DETAIL.",
    description:
      "Discover exceptional comfort, elegant interiors and premium driving experiences.",
  },
  {
    image: "/hero-interior-2.webp",
    portrait: true,
    eyebrow: "DRIVE DIFFERENT",
    title: "WELCOME TO",
    highlight: "THE FUTURE.",
    description:
      "Explore modern technology, innovation and a new level of driving comfort.",
  },
  {
    image: "/hero-range-rover.webp",
    portrait: true,
    eyebrow: "DISCOVER YOUR NEXT CAR",
    title: "YOUR STYLE.",
    highlight: "YOUR JOURNEY.",
    description:
      "Find a vehicle that reflects your lifestyle, ambition and personality.",
  },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  const next = () => {
    setActive((current) => (current + 1) % slides.length);
  };

  const previous = () => {
    setActive((current) => (current - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[680px] overflow-hidden bg-[#05080C] sm:min-h-[720px] md:min-h-[760px]">
      {slides.map((slide, index) => (
        <div
          key={slide.image}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            active === index ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          aria-hidden={active !== index}
        >
          {slide.portrait ? (
            <>
              <img
                src={slide.image}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-2xl"
                loading="lazy"
              />
              <img
                src={slide.image}
                alt="Luxury vehicle interior"
                className="absolute inset-0 h-full w-full object-contain object-center md:object-right"
                loading={index === 1 ? "eager" : "lazy"}
                decoding="async"
              />
            </>
          ) : (
            <img
              src={slide.image}
              alt="DANSales premium vehicle showroom"
              className="absolute inset-0 h-full w-full object-cover object-center"
              fetchPriority="high"
              decoding="async"
            />
          )}
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-[#05080C]/95 via-[#05080C]/70 to-[#05080C]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070B10] via-transparent to-black/25" />

      <div className="relative z-10 mx-auto flex min-h-[680px] max-w-[1400px] items-center px-6 pb-24 pt-20 sm:min-h-[720px] md:min-h-[760px] lg:px-12">
        <div className="max-w-3xl">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#42D6C0]" />
            <p className="text-xs font-bold tracking-[0.3em] text-[#42D6C0]">
              {slides[active].eyebrow}
            </p>
          </div>

          <h1 className="text-4xl font-black uppercase leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            {slides[active].title}
            <span className="block text-[#42D6C0]">
              {slides[active].highlight}
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/90 md:text-lg">
            {slides[active].description}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#vehicles"
              className="rounded-full bg-[#42D6C0] px-8 py-4 text-sm font-black text-[#06110F] transition hover:bg-white"
            >
              EXPLORE VEHICLES →
            </a>
            <a
              href="https://wa.me/250791831378"
              className="rounded-full border border-white/60 px-8 py-4 text-sm font-bold text-white transition hover:border-[#42D6C0] hover:text-[#42D6C0]"
            >
              CONTACT US
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 z-20 mx-auto flex max-w-[1400px] items-center justify-between px-6 lg:px-12">
        <div className="flex items-center gap-3">
          {slides.map((slide, index) => (
            <button
              key={slide.image}
              onClick={() => setActive(index)}
              aria-label={`Show slide ${index + 1}`}
              aria-current={active === index ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                active === index
                  ? "w-10 bg-[#42D6C0]"
                  : "w-2.5 bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="mr-3 hidden text-xs font-bold tracking-widest text-white/70 sm:block">
            0{active + 1} / 0{slides.length}
          </span>
          <button
            onClick={previous}
            aria-label="Previous slide"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 text-3xl text-white transition hover:border-[#42D6C0] hover:bg-[#42D6C0] hover:text-black"
          >
            ‹
          </button>
          <button
            onClick={next}
            aria-label="Next slide"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#42D6C0] text-3xl text-black transition hover:bg-white"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
