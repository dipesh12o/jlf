import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { Reveal } from '../components/Reveal';
import { CtaSection } from '../components/CtaSection';

interface JlfRule {
  number: string;
  title: string;
  points: string[];
}

const jlfRules: JlfRule[] = [
  {
    number: '01',
    title: 'Age Eligibility',
    points: [
      'New JLF members should be between 30 and 45 years of age.',
      'Membership outside this age limit may be considered only under special circumstances.',
    ],
  },
  {
    number: '02',
    title: 'Business Requirement & First Preference to JLF Members',
    points: [
      'If a member has any business requirement that can be fulfilled by another JLF member, the member must contact the relevant JLF member first.',
      'The requirement must first be discussed with the relevant member.',
      'If both parties mutually agree, the business should not be taken from an outside source.',
      'If both parties do not mutually agree and the work cannot be fulfilled, the business may be taken from outside.',
      'If a member takes business from outside without contacting the relevant JLF member, a warning will be given the first time.',
      'If the same violation happens a second time, the member will be removed from the group.',
      'The final decision will be made by the JLF Founder.',
    ],
  },
  {
    number: '03',
    title: 'Monthly Meeting Attendance',
    points: [
      'Regular and proper attendance at JLF monthly meetings is mandatory.',
      'A member may skip a maximum of 3 meetings.',
      'If a member skips more than 3 meetings, they may be removed from the group.',
      'If the member has a genuine reason, the Founder may allow them to continue under special circumstances.',
    ],
  },
  {
    number: '04',
    title: 'Status / Promotion Rule',
    points: [
      'Business promotion through WhatsApp status sharing will follow a reciprocal arrangement.',
      "Members who promote other JLF members' statuses should also have their own statuses promoted by other members.",
      'Members who do not participate in status promotion will not be included in the Status Promotion List.',
      "The purpose is equal participation in promoting all members' businesses.",
    ],
  },
  {
    number: '05',
    title: 'Service Quality, Complaint & Exit Process',
    points: [
      'If a JLF member has a service issue, delay, work/product quality issue, or complaint against another member:',
      'The complaint must be raised by three different members.',
      'These three members must individually inform the concerned member about the issue.',
      'All three must also inform the Group Founder.',
      'If the concerned member does not improve their service within the specified time despite these complaints, they may be removed from JLF.',
    ],
  },
  {
    number: '06',
    title: 'Behavior & Conduct',
    points: [
      'Members must not gossip, criticize unnecessarily, make allegations, or discuss negative personal matters about another member, their business, or personal life.',
      'This rule applies during monthly meetings, official parties/events, and JLF-organized functions.',
      'If a member is found misbehaving at any event or activity, they may be removed from the group without prior warning.',
    ],
  },
];

export function RulesPage() {
  usePageMeta({
    title: 'JLF Rules & Regulations | Jhunjhunu Leaders Forum',
    description:
      'Official Rules and Regulations of Jhunjhunu Leaders Forum (JLF) covering membership eligibility, first preference, attendance, status promotion, service quality, and conduct.',
  });

  return (
    <div>
      {/* Editorial Header */}
      <section className="border-b border-[#E2DDD3] bg-[#F2EFE9] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
            Community Governance
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#14191F] sm:text-5xl">
            JLF Rules &amp; Regulations
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525B66] sm:text-lg">
            Official community guidelines established to maintain trust, mutual respect, equal
            participation, and high service standards across Jhunjhunu Leaders Forum.
          </p>
        </div>
      </section>

      {/* Rules 1 to 6 */}
      <section className="border-b border-[#E2DDD3] bg-[#FAF8F4] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {jlfRules.map((rule, idx) => (
              <Reveal key={rule.number} delayMs={idx * 50}>
                <article className="border border-[#E2DDD3] bg-white p-6 sm:p-8 lg:p-9">
                  <div className="flex flex-col gap-5 sm:flex-row sm:gap-8">
                    <div className="shrink-0">
                      <span className="inline-flex h-12 w-12 items-center justify-center border border-[#B8862D]/60 bg-[#14191F] font-serif text-lg font-semibold text-[#D4A853]">
                        {rule.number}
                      </span>
                    </div>

                    <div className="flex-1">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A631E]">
                        Rule {Number(rule.number)}
                      </span>
                      <h2 className="mt-1 font-serif text-2xl font-semibold text-[#14191F]">
                        {rule.title}
                      </h2>

                      <ul className="mt-4 space-y-2.5 border-t border-[#E2DDD3] pt-4">
                        {rule.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[#525B66] sm:text-[15px]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B8862D]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border border-[#E2DDD3] bg-[#F2EFE9] p-7 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#14191F]">
                Interested in joining Jhunjhunu Leaders Forum?
              </h2>
              <p className="mt-1 text-sm text-[#525B66]">
                Review the guidelines above and submit your membership application online.
              </p>
            </div>
            <Link
              to="/join"
              className="inline-flex shrink-0 items-center gap-2 bg-[#14191F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] transition-colors hover:bg-[#1B3B36]"
            >
              <span>Apply to Join JLF</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
