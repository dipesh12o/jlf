import { Link } from 'react-router-dom';
import { ArrowRight, Building2, MapPin, Phone, User } from 'lucide-react';
import type { MemberBusiness } from '../data/members';

interface MemberCardProps {
  member: MemberBusiness;
}

function getBusinessInitials(name: string): string {
  const words = name
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 'JLF';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function MemberCard({ member }: MemberCardProps) {
  const primaryPhone = member.phoneNumbers[0]?.number;
  const telHref = primaryPhone ? `tel:${primaryPhone.replace(/[^+\d]/g, '')}` : undefined;
  const memberDisplay = member.additionalMembers?.length
    ? `${member.memberName ?? ''} & ${member.additionalMembers.join(', ')}`
    : member.memberName;
  const locationDisplay =
    member.address ?? member.branches?.[0] ?? member.location;

  return (
    <article className="group flex h-full flex-col border border-[#E2DDD3] bg-[#FAF8F4] transition-all duration-300 hover:border-[#B8862D]/80 hover:shadow-[0_14px_34px_rgba(20,25,31,0.06)]">
      {/* Visual Header */}
      <div
        className={`relative aspect-[16/11] w-full overflow-hidden border-b border-[#E2DDD3] ${
          member.imageBg === 'light' ? 'bg-[#EAEAEA]' : 'bg-[#14191F]'
        }`}
      >
        {member.image ? (
          <img
            src={member.image}
            alt={member.businessName}
            loading="lazy"
            style={member.imagePosition ? { objectPosition: member.imagePosition } : undefined}
            className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
              member.imageFit === 'contain'
                ? member.imageBg === 'light'
                  ? 'object-contain p-3 pb-8'
                  : 'object-contain'
                : 'object-cover object-top'
            }`}
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_top,#222A33_0%,#14191F_80%)] p-6 text-center">
            <div className="pointer-events-none absolute inset-3 border border-[#B8862D]/20" />
            <div className="flex h-12 w-12 items-center justify-center border border-[#B8862D]/50 bg-[#1B222A]">
              <span className="font-serif text-base font-semibold tracking-widest text-[#D4A853]">
                {getBusinessInitials(member.businessName)}
              </span>
            </div>
            <span className="mt-2.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#8C95A0]">
              <Building2 className="h-3 w-3 text-[#B8862D]" />
              JLF Member Enterprise
            </span>
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#14191F]/70 to-transparent" />
        <span className="absolute bottom-3 left-4 inline-block max-w-[calc(100%-2rem)] truncate border border-[#FAF8F4]/30 bg-[#14191F]/90 px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#FAF8F4] backdrop-blur-sm">
          {member.category}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-xl font-semibold leading-snug text-[#14191F]">
            {member.businessName}
          </h3>
        </div>

        {memberDisplay && (
          <div className="mt-2 flex items-center gap-2 text-xs font-medium text-[#525B66]">
            <User className="h-3.5 w-3.5 shrink-0 text-[#B8862D]" />
            <span>
              {memberDisplay}
              {member.associatedLeadershipRole ? ` · ${member.associatedLeadershipRole}` : ''}
            </span>
          </div>
        )}

        <p className="mt-3.5 line-clamp-3 text-sm leading-relaxed text-[#525B66]">
          {member.description}
        </p>

        <div className="mt-auto pt-5">
          {locationDisplay && (
            <div className="mb-4 flex items-center gap-2 border-t border-[#E2DDD3] pt-3.5 text-xs text-[#525B66]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B8862D]" />
              <span className="truncate">{locationDisplay}</span>
            </div>
          )}

          <div className={`flex items-center gap-2.5 ${!locationDisplay ? 'border-t border-[#E2DDD3] pt-4' : ''}`}>
            <Link
              to={`/members/${member.slug}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 bg-[#14191F] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#FAF8F4] transition-colors hover:bg-[#1B3B36]"
            >
              <span>View Details</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            {telHref && (
              <a
                href={telHref}
                aria-label={`Call ${member.businessName}`}
                className="inline-flex items-center justify-center gap-1.5 border border-[#E2DDD3] bg-[#FAF8F4] px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#14191F] transition-colors hover:border-[#B8862D] hover:text-[#8A631E]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
