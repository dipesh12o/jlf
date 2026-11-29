import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#14191F] py-20 sm:py-24 text-[#FAF8F4]">
      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #D4A853 1px, transparent 1px), linear-gradient(to bottom, #D4A853 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <span className="inline-block border border-[#B8862D]/60 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4A853]">
            Jhunjhunu Leaders Forum
          </span>

          <h2 className="mt-6 font-serif text-3xl font-semibold tracking-tight text-[#FAF8F4] sm:text-4xl lg:text-5xl">
            Your Business. Your Network. Your Growth.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#B6BEC7] sm:text-lg">
            Be part of a community that believes in meaningful connections, mutual support, and
            growing Jhunjhunu&apos;s business ecosystem together.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/members"
              className="inline-flex w-full items-center justify-center gap-2 bg-[#B8862D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#14191F] transition-colors hover:bg-[#D4A853] sm:w-auto"
            >
              <span>Explore Our Community</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center border border-[#FAF8F4]/35 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] transition-colors hover:border-[#D4A853] hover:text-[#D4A853] sm:w-auto"
            >
              Contact JLF
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
