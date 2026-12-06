import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export interface HeroSlide {
  id: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  isLogoFeature?: boolean;
  badge: string;
  headline: string;
  description: string;
  primaryCta: {
    label: string;
    to: string;
  };
  secondaryCta?: {
    label: string;
    to: string;
  };
}

const heroSlides: HeroSlide[] = [
  {
    id: 'slide-community',
    image: '/images/jlf-meeting-hero.jpg',
    imageAlt: 'Members of Jhunjhunu Leaders Forum gathered at a JLF business networking meeting',
    imagePosition: '50% 55%',
    badge: 'Jhunjhunu Leaders Forum · Rajasthan',
    headline: 'Building Stronger Businesses Through Stronger Connections',
    description:
      'Jhunjhunu Leaders Forum brings together entrepreneurs and business leaders from different industries to build meaningful relationships, share opportunities, support local businesses, and grow together.',
    primaryCta: {
      label: 'Request an Invitation',
      to: '/join',
    },
    secondaryCta: {
      label: 'Explore Our Members',
      to: '/members',
    },
  },
  {
    id: 'slide-collaborate',
    image: '/images/hero-forum.jpg',
    imageAlt: 'Jhunjhunu Leaders Forum entrepreneurs collaborating around a conference table',
    badge: 'Networking · Referrals · Collaboration',
    headline: 'Connect. Collaborate. Grow.',
    description:
      "A growing community of Jhunjhunu's business leaders working together through networking, referrals, collaboration, and shared growth.",
    primaryCta: {
      label: 'Join JLF',
      to: '/join',
    },
    secondaryCta: {
      label: 'Our Leadership',
      to: '/founders',
    },
  },
  {
    id: 'slide-industries',
    image: '/images/about-collaboration.jpg',
    imageAlt: 'Business leaders in Jhunjhunu discussing collaboration and mutual support',
    badge: 'One Community · Multiple Industries',
    headline: 'One Community. Multiple Industries. Shared Success.',
    description:
      'Discover a network of ambitious local entrepreneurs who believe in building stronger businesses through trust, meaningful connections, and collaboration.',
    primaryCta: {
      label: 'Meet Our Members',
      to: '/members',
    },
  },
];

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef<number>(0);

  const totalSlides = heroSlides.length;

  const goToSlide = useCallback(
    (index: number) => {
      setActiveIndex(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const nextSlide = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null) return;
    if (touchDeltaX.current <= -45) {
      nextSlide();
    } else if (touchDeltaX.current >= 45) {
      prevSlide();
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
  };

  return (
    <section
      aria-label="Jhunjhunu Leaders Forum Highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden border-b border-[#E2DDD3] bg-[#14191F] text-[#FAF8F4]"
    >
      {/* Left-to-Right Sliding Track */}
      <div
        className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {heroSlides.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== activeIndex}
            className="relative min-h-[540px] w-full shrink-0 sm:min-h-[600px] lg:min-h-[640px]"
          >
            {slide.isLogoFeature ? (
              <>
                {/* Rich Editorial Background for Official Logo Slide */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-[#14191F] via-[#1B232D] to-[#11161C]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(184,134,45,0.14),transparent_55%)]"
                />
              </>
            ) : (
              <>
                {/* Background Image */}
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  style={slide.imagePosition ? { objectPosition: slide.imagePosition } : undefined}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />

                {/* Readability Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#14191F]/90 via-[#14191F]/70 to-[#14191F]/35"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#14191F]/80 via-transparent to-[#14191F]/30"
                />
              </>
            )}

            {/* Slide Content */}
            <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
              <div
                className={
                  slide.isLogoFeature
                    ? 'grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12'
                    : 'w-full'
                }
              >
                <div className={slide.isLogoFeature ? 'max-w-2xl lg:col-span-7' : 'max-w-2xl'}>
                  <div className="inline-flex items-center gap-2.5 border border-[#B8862D]/60 bg-[#14191F]/75 px-3.5 py-1.5 backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D4A853]" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4A853]">
                      {slide.badge}
                    </span>
                  </div>

                  {idx === 0 ? (
                    <h1 className="mt-6 font-serif text-3xl font-semibold leading-[1.14] tracking-tight text-[#FAF8F4] sm:text-5xl lg:text-[3.25rem]">
                      {slide.headline}
                    </h1>
                  ) : (
                    <h2 className="mt-6 font-serif text-3xl font-semibold leading-[1.14] tracking-tight text-[#FAF8F4] sm:text-5xl lg:text-[3.25rem]">
                      {slide.headline}
                    </h2>
                  )}

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E2E6EB] sm:text-lg">
                    {slide.description}
                  </p>

                  <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                    <Link
                      to={slide.primaryCta.to}
                      tabIndex={idx === activeIndex ? 0 : -1}
                      className="inline-flex items-center justify-center gap-2 bg-[#B8862D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#14191F] transition-colors hover:bg-[#D4A853]"
                    >
                      <span>{slide.primaryCta.label}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    {slide.secondaryCta && (
                      <Link
                        to={slide.secondaryCta.to}
                        tabIndex={idx === activeIndex ? 0 : -1}
                        className="inline-flex items-center justify-center border border-[#FAF8F4]/50 bg-[#14191F]/40 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] backdrop-blur-sm transition-colors hover:border-[#D4A853] hover:text-[#D4A853]"
                      >
                        {slide.secondaryCta.label}
                      </Link>
                    )}
                  </div>
                </div>

                {slide.isLogoFeature && (
                  <div className="flex justify-center lg:col-span-5 lg:justify-end">
                    <div className="relative aspect-[573/510] w-full max-w-[340px] overflow-hidden border border-[#B8862D]/50 bg-[#FAF8F4] shadow-[0_24px_60px_rgba(0,0,0,0.4)] sm:max-w-[400px] lg:max-w-none">
                      <img
                        src={slide.image}
                        alt={slide.imageAlt}
                        loading="eager"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Previous / Next Controls (Desktop & Tablet) */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#FAF8F4]/25 bg-[#14191F]/65 text-[#FAF8F4] backdrop-blur-sm transition-colors hover:border-[#D4A853] hover:text-[#D4A853] md:inline-flex lg:left-6"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#FAF8F4]/25 bg-[#14191F]/65 text-[#FAF8F4] backdrop-blur-sm transition-colors hover:border-[#D4A853] hover:text-[#D4A853] md:inline-flex lg:right-6"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Bottom Slide Indicators */}
      <div className="absolute inset-x-0 bottom-5 z-10 mx-auto flex max-w-7xl items-center justify-between px-4 sm:bottom-7 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose hero slide">
          {heroSlides.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Slide ${idx + 1}: ${slide.headline}`}
                onClick={() => goToSlide(idx)}
                className={`h-1.5 transition-all duration-300 ${
                  active ? 'w-10 bg-[#D4A853]' : 'w-4 bg-[#FAF8F4]/40 hover:bg-[#FAF8F4]/70'
                }`}
              />
            );
          })}
        </div>

        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D7DCE2]">
          0{activeIndex + 1} / 0{totalSlides}
        </span>
      </div>
    </section>
  );
}
