import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2 } from 'lucide-react';
import { getFounderBusiness, type FounderProfile } from '../data/founders';

interface FounderCardProps {
  founder: FounderProfile;
  editorial?: boolean;
}

export function FounderCard({ founder, editorial = false }: FounderCardProps) {
  const associatedBusiness = getFounderBusiness(founder);

  return (
    <article className="group flex h-full flex-col border border-[#E2DDD3] bg-[#FAF8F4] transition-all duration-300 hover:border-[#B8862D]/70 hover:shadow-[0_12px_32px_rgba(20,25,31,0.06)]">
      {/* Portrait Container */}
      <div className="relative aspect-[4/4.3] w-full overflow-hidden border-b border-[#E2DDD3] bg-[#14191F]">
        {founder.image ? (
          <img
            src={founder.image}
            alt={`${founder.name} — ${founder.designation}`}
            loading="lazy"
            style={founder.imagePosition ? { objectPosition: founder.imagePosition } : undefined}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_top,#222A33_0%,#14191F_75%)] p-8 text-center">
            <div className="pointer-events-none absolute inset-4 border border-[#B8862D]/25" />
            <div className="flex h-24 w-24 items-center justify-center border border-[#B8862D]/60 bg-[#1B222A] transition-transform duration-300 group-hover:scale-105">
              <span className="font-serif text-3xl font-semibold tracking-[0.12em] text-[#D4A853]">
                {founder.initials}
              </span>
            </div>
            <span className="mt-5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8C95A0]">
              JLF Leadership
            </span>
          </div>
        )}

        <div className="absolute left-4 top-4 border border-[#B8862D]/60 bg-[#14191F]/90 px-3 py-1 backdrop-blur-sm">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D4A853]">
            {founder.roleType}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-serif text-2xl font-semibold tracking-tight text-[#14191F]">
          {founder.name}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-[#8A631E]">{founder.designation}</p>

        {editorial && founder.bio && (
          <p className="mt-4 text-sm leading-relaxed text-[#525B66]">{founder.bio}</p>
        )}

        {editorial && founder.leadershipMessage && (
          <blockquote className="mt-4 border-l-2 border-[#B8862D] pl-4 text-sm italic leading-relaxed text-[#14191F]/85">
            &ldquo;{founder.leadershipMessage}&rdquo;
          </blockquote>
        )}

        {associatedBusiness && (
          <div className="mt-auto pt-5">
            <div className="border-t border-[#E2DDD3] pt-4">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#525B66]">
                Associated Business
              </span>
              <Link
                to={`/members/${associatedBusiness.slug}`}
                className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#14191F] transition-colors hover:text-[#8A631E]"
              >
                <Building2 className="h-4 w-4 shrink-0 text-[#B8862D]" />
                <span>{associatedBusiness.businessName}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
              <p className="mt-1 text-xs text-[#525B66]">{associatedBusiness.category}</p>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
