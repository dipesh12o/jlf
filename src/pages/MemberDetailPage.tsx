import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Tag,
  User,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { membersData } from '../data/members';
import { CtaSection } from '../components/CtaSection';

function normalizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/[^\d]/g, '');
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function MemberDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const member = membersData.find((m) => m.slug === slug);

  usePageMeta({
    title: member
      ? `${member.businessName} | JLF Exclusive Members`
      : 'Member Not Found | JLF',
    description:
      member?.description ?? 'Business profile in Jhunjhunu Leaders Forum (JLF).',
  });

  if (!member) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-serif text-3xl font-semibold text-[#14191F]">
          Member Business Not Found
        </h1>
        <p className="mt-3 text-sm text-[#525B66]">
          The requested business profile could not be found in the JLF directory.
        </p>
        <Link
          to="/members"
          className="mt-7 inline-flex items-center gap-2 bg-[#14191F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Exclusive Members</span>
        </Link>
      </section>
    );
  }

  const memberDisplay = member.additionalMembers?.length
    ? `${member.memberName ?? ''} & ${member.additionalMembers.join(', ')}`
    : member.memberName;

  const hasContactDetails = Boolean(
    (member.branches && member.branches.length > 0) ||
      member.address ||
      member.location ||
      member.phoneNumbers.length > 0 ||
      member.email ||
      member.instagramUrl ||
      member.website
  );

  return (
    <div>
      <section className="border-b border-[#E2DDD3] bg-[#FAF8F4] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/members"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#525B66] transition-colors hover:text-[#14191F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Exclusive Members</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Visual & Contact Panel */}
            <div className="lg:col-span-5">
              {member.image ? (
                <div
                  className={`overflow-hidden border border-[#E2DDD3] ${
                    member.imageBg === 'light' ? 'bg-[#EAEAEA]' : 'bg-[#14191F]'
                  }`}
                >
                  <img
                    src={member.image}
                    alt={member.businessName}
                    style={member.imagePosition ? { objectPosition: member.imagePosition } : undefined}
                    className={`aspect-[4/3] w-full ${
                      member.imageFit === 'contain'
                        ? member.imageBg === 'light'
                          ? 'object-contain p-5'
                          : 'object-contain'
                        : 'object-cover object-top'
                    }`}
                  />
                </div>
              ) : (
                <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center border border-[#E2DDD3] bg-[radial-gradient(circle_at_top,#222A33_0%,#14191F_80%)] p-8 text-center">
                  <div className="pointer-events-none absolute inset-4 border border-[#B8862D]/25" />
                  <Building2 className="h-10 w-10 text-[#D4A853]" />
                  <p className="mt-3 font-serif text-xl font-semibold text-[#FAF8F4]">
                    {member.businessName}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#8C95A0]">
                    {member.category}
                  </p>
                </div>
              )}

              {hasContactDetails && (
              <div className="mt-6 border border-[#E2DDD3] bg-[#F2EFE9] p-6 sm:p-7">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#8A631E]">
                  Business Contact &amp; Location
                </h2>

                <dl className="mt-5 space-y-4 text-sm">
                  {member.branches && member.branches.length > 0 ? (
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8862D]" />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#525B66]">
                          Branches
                        </dt>
                        <dd className="mt-1 space-y-2 text-[#14191F]">
                          {member.branches.map((branch, index) => (
                            <p key={branch}>
                              <span className="font-semibold">Branch {index + 1}:</span> {branch}
                            </p>
                          ))}
                        </dd>
                      </div>
                    </div>
                  ) : (
                    (member.address || member.location) && (
                      <div className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8862D]" />
                        <div>
                          <dt className="text-xs font-semibold uppercase tracking-wider text-[#525B66]">
                            Address
                          </dt>
                          <dd className="mt-0.5 text-[#14191F]">
                            {member.address
                              ? member.address.toLowerCase().includes('jhunjhunu') ||
                                member.address.toLowerCase().includes('rajasthan') ||
                                member.address.toLowerCase().includes('nawalgarh')
                                ? member.address
                                : `${member.address}, ${member.location ?? ''}`
                              : member.location}
                          </dd>
                        </div>
                      </div>
                    )
                  )}

                  {member.phoneNumbers.length > 0 && (
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B8862D]" />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#525B66]">
                          {member.phoneNumbers.length > 1 ? 'Contacts' : 'Phone'}
                        </dt>
                        <dd className="mt-1 space-y-1.5">
                          {member.phoneNumbers.map((p) => (
                            <div key={p.number}>
                              {p.label && (
                                <span className="mr-1.5 text-xs font-medium text-[#525B66]">
                                  {p.label}:
                                </span>
                              )}
                              <a
                                href={`tel:${p.number.replace(/[^+\d]/g, '')}`}
                                className="font-medium text-[#14191F] hover:text-[#8A631E]"
                              >
                                {p.number}
                              </a>
                            </div>
                          ))}
                        </dd>
                      </div>
                    </div>
                  )}

                  {member.email && (
                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B8862D]" />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#525B66]">
                          Email
                        </dt>
                        <dd className="mt-0.5">
                          <a
                            href={`mailto:${member.email}`}
                            className="break-all font-medium text-[#14191F] hover:text-[#8A631E]"
                          >
                            {member.email}
                          </a>
                        </dd>
                      </div>
                    </div>
                  )}

                  {member.instagramUrl && (
                    <div className="flex items-start gap-3">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B8862D]"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#525B66]">
                          Instagram
                        </dt>
                        <dd className="mt-0.5">
                          <a
                            href={member.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-[#14191F] hover:text-[#8A631E]"
                          >
                            <span>{member.instagramHandle ?? 'Instagram Profile'}</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </dd>
                      </div>
                    </div>
                  )}

                  {member.website && (
                    <div className="flex items-start gap-3">
                      <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#B8862D]" />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#525B66]">
                          Website
                        </dt>
                        <dd className="mt-0.5">
                          <a
                            href={member.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-[#14191F] hover:text-[#8A631E]"
                          >
                            <span>Visit Website</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </dd>
                      </div>
                    </div>
                  )}
                </dl>

                {member.phoneNumbers.length > 0 && (
                  <div className="mt-7 space-y-2.5">
                    {member.phoneNumbers.map((p) => {
                      const tel = `tel:${p.number.replace(/[^+\d]/g, '')}`;
                      const wa = `https://wa.me/${normalizeWhatsappNumber(p.number)}`;
                      return (
                        <div key={p.number} className="grid grid-cols-2 gap-2.5">
                          <a
                            href={tel}
                            className="inline-flex items-center justify-center gap-1.5 bg-[#14191F] px-3 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#FAF8F4] transition-colors hover:bg-[#1B3B36]"
                          >
                            <Phone className="h-3.5 w-3.5" />
                            <span>
                              {p.label
                                ? `Call ${p.label.replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.)\s+/i, '').split(' ')[0]}`
                                : 'Call'}
                            </span>
                          </a>
                          {p.whatsapp && (
                            <a
                              href={wa}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 border border-[#1B3B36] bg-white px-3 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#1B3B36] transition-colors hover:bg-[#1B3B36] hover:text-[#FAF8F4]"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              <span>WhatsApp</span>
                            </a>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
              )}
            </div>

            {/* Right: Business Overview & Services */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-block border border-[#B8862D]/50 bg-[#F2EFE9] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#8A631E]">
                  {member.category}
                </span>
                {member.associatedLeadershipRole && (
                  <span className="inline-block bg-[#14191F] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#D4A853]">
                    {member.associatedLeadershipRole}
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#14191F] sm:text-4xl lg:text-5xl">
                {member.businessName}
              </h1>

              {member.brandName && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#8A631E]">
                  <Tag className="h-3.5 w-3.5" />
                  <span>Brand: {member.brandName}</span>
                </p>
              )}

              {memberDisplay && (
                <div className="mt-4 inline-flex flex-wrap items-center gap-2.5 border border-[#E2DDD3] bg-[#F2EFE9]/70 px-4 py-2 text-sm">
                  <User className="h-4 w-4 shrink-0 text-[#B8862D]" />
                  <span className="font-semibold text-[#14191F]">{memberDisplay}</span>
                  {(member.profession || member.associatedLeadershipRole) && (
                    <span className="text-[#525B66]">
                      · {member.profession ?? member.associatedLeadershipRole}
                    </span>
                  )}
                </div>
              )}

              {member.additionalBusinesses && member.additionalBusinesses.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {member.additionalBusinesses.map((biz) => (
                    <span
                      key={biz}
                      className="inline-flex items-center gap-1.5 border border-[#E2DDD3] bg-white px-3 py-1 text-xs font-semibold text-[#14191F]"
                    >
                      <Building2 className="h-3.5 w-3.5 text-[#B8862D]" />
                      {biz}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-7 border-t border-[#E2DDD3] pt-7">
                <h2 className="font-serif text-2xl font-semibold text-[#14191F]">
                  About the Business
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#525B66]">
                  {member.description}
                </p>
              </div>

              {member.brandsCarried && (
                <div className="mt-6 border border-[#E2DDD3] bg-[#F2EFE9]/60 px-5 py-4 text-sm">
                  <span className="font-semibold text-[#14191F]">Brands Available: </span>
                  <span className="text-[#525B66]">{member.brandsCarried}</span>
                </div>
              )}

              {member.services.length > 0 && (
                <div className="mt-9 border-t border-[#E2DDD3] pt-7">
                  <h2 className="font-serif text-2xl font-semibold text-[#14191F]">
                    Products, Services &amp; Specialization
                  </h2>
                  <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {member.services.map((service) => (
                      <li
                        key={service}
                        className="flex items-start gap-3 border border-[#E2DDD3] bg-[#FAF8F4] px-4 py-3 text-sm font-medium text-[#14191F]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8862D]" />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
