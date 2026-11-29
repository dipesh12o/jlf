import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Users } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { coreTeamMembers } from '../data/coreTeam';
import { Reveal } from '../components/Reveal';
import { CtaSection } from '../components/CtaSection';

export function CoreTeamPage() {
  usePageMeta({
    title: 'Core Team | JLF — Jhunjhunu Leaders Forum',
    description:
      'Meet the Core Team responsible for organizing and supporting Jhunjhunu Leaders Forum (JLF) initiatives and member activities.',
  });

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E2DDD3] bg-[#F2EFE9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
            Organization &amp; Governance
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#14191F] sm:text-5xl">
            Core Team
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525B66] sm:text-lg">
            The individuals responsible for coordinating JLF&apos;s community activities, member
            engagement, and collaborative initiatives across Jhunjhunu.
          </p>
        </div>
      </section>

      {/* Core Team Grid or Confirmed-Pending State */}
      <section className="border-b border-[#E2DDD3] bg-[#FAF8F4] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {coreTeamMembers.length > 0 ? (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {coreTeamMembers.map((member, idx) => (
                <Reveal key={member.id} delayMs={idx * 80}>
                  <article className="flex h-full flex-col border border-[#E2DDD3] bg-[#FAF8F4]">
                    <div className="aspect-[4/4] w-full overflow-hidden border-b border-[#E2DDD3] bg-[#14191F]">
                      {member.image ? (
                        <img
                          src={member.image}
                          alt={member.name}
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[#D4A853]">
                          <Users className="h-12 w-12 opacity-60" />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="font-serif text-2xl font-semibold text-[#14191F]">
                        {member.name}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-[#8A631E]">{member.designation}</p>
                      {member.intro && (
                        <p className="mt-3 text-sm leading-relaxed text-[#525B66]">
                          {member.intro}
                        </p>
                      )}
                      {member.businessName && (
                        <div className="mt-auto pt-5">
                          <div className="flex items-center gap-2 border-t border-[#E2DDD3] pt-4 text-sm font-semibold text-[#14191F]">
                            <Building2 className="h-4 w-4 text-[#B8862D]" />
                            {member.businessSlug ? (
                              <Link
                                to={`/members/${member.businessSlug}`}
                                className="hover:text-[#8A631E]"
                              >
                                {member.businessName}
                              </Link>
                            ) : (
                              <span>{member.businessName}</span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="mx-auto max-w-2xl border border-[#E2DDD3] bg-[#F2EFE9]/60 p-8 text-center sm:p-12">
                <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#B8862D]/50 bg-[#14191F] text-[#D4A853]">
                  <Users className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-serif text-2xl font-semibold text-[#14191F] sm:text-3xl">
                  Core Team Directory
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#525B66] sm:text-base">
                  Officially confirmed Core Team appointments for Jhunjhunu Leaders Forum will be
                  published here as they are announced. In the meantime, you can learn about our
                  founding leadership or explore our member businesses.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                  <Link
                    to="/founders"
                    className="inline-flex items-center gap-2 bg-[#14191F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] transition-colors hover:bg-[#1B3B36]"
                  >
                    <span>Meet Our Founders</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 border border-[#14191F]/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F] transition-colors hover:border-[#B8862D] hover:text-[#8A631E]"
                  >
                    <span>Contact JLF</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
