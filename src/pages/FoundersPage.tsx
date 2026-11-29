import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { foundersData } from '../data/founders';
import { FounderCard } from '../components/FounderCard';
import { Reveal } from '../components/Reveal';
import { CtaSection } from '../components/CtaSection';

export function FoundersPage() {
  usePageMeta({
    title: 'Our Founders | JLF — Jhunjhunu Leaders Forum',
    description:
      'Meet the Founder and Co-Founders of Jhunjhunu Leaders Forum (JLF): Mr. Praveen Janu, Mr. Ajay Jangir, and Mr. Hemant Jangir.',
  });

  const founder = foundersData.find((f) => f.roleType === 'Founder');
  const coFounders = foundersData.filter((f) => f.roleType === 'Co-Founder');

  return (
    <div>
      {/* Editorial Header */}
      <section className="border-b border-[#E2DDD3] bg-[#F2EFE9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
            Leadership &amp; Stewardship
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#14191F] sm:text-5xl">
            Our Founders
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525B66] sm:text-lg">
            Jhunjhunu Leaders Forum was established to unite Jhunjhunu&apos;s entrepreneurs under a
            shared commitment to trust, collaboration, and collective business growth.
          </p>
        </div>
      </section>

      {/* Founder Spotlight */}
      {founder && (
        <section className="border-b border-[#E2DDD3] bg-[#FAF8F4] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-10 bg-[#B8862D]" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
                  Founder
                </span>
              </div>
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <FounderCard founder={founder} editorial />
                </div>
                <div className="lg:col-span-7 lg:pl-6">
                  <h2 className="font-serif text-3xl font-semibold text-[#14191F]">
                    {founder.name}
                  </h2>
                  <p className="mt-2 text-sm font-semibold uppercase tracking-[0.12em] text-[#8A631E]">
                    {founder.designation}
                  </p>
                  <div className="my-6 h-px w-16 bg-[#E2DDD3]" />
                  <p className="text-base leading-relaxed text-[#525B66]">
                    As Founder of Jhunjhunu Leaders Forum, {founder.name} helped shape a community
                    where local business owners can connect with integrity, share referrals, and
                    support each other&apos;s long-term success.
                  </p>
                  <div className="mt-8">
                    <Link
                      to="/members"
                      className="inline-flex items-center gap-2 border border-[#14191F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F] transition-colors hover:bg-[#14191F] hover:text-[#FAF8F4]"
                    >
                      <span>Explore Member Directory</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Co-Founders */}
      <section className="border-b border-[#E2DDD3] bg-[#FAF8F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex items-center gap-3">
              <span className="h-px w-10 bg-[#B8862D]" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
                Co-Founders
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:max-w-4xl">
            {coFounders.map((cf, idx) => (
              <Reveal key={cf.id} delayMs={idx * 100}>
                <FounderCard founder={cf} editorial />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
