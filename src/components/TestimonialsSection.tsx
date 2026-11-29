import { Quote } from 'lucide-react';
import { testimonialsData } from '../data/testimonials';
import { Reveal } from './Reveal';

/**
 * Renders genuine member testimonials when available.
 * Remains intentionally hidden until real member testimonials are provided.
 */
export function TestimonialsSection() {
  if (testimonialsData.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-[#E2DDD3] bg-[#F2EFE9] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
              Member Voices
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#14191F] sm:text-4xl">
              Perspectives from Our Community
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonialsData.map((item) => (
            <Reveal key={item.id}>
              <blockquote className="flex h-full flex-col border border-[#E2DDD3] bg-[#FAF8F4] p-7">
                <Quote className="h-6 w-6 text-[#B8862D]" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#14191F]">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-6 border-t border-[#E2DDD3] pt-4">
                  <p className="font-serif text-base font-semibold text-[#14191F]">
                    {item.memberName}
                  </p>
                  <p className="text-xs text-[#525B66]">
                    {item.businessName}
                    {item.category ? ` · ${item.category}` : ''}
                  </p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
