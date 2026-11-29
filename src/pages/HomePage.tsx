import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Handshake,
  HeartHandshake,
  Megaphone,
  Network,
  Share2,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { foundersData } from '../data/founders';
import { membersData } from '../data/members';
import { networkingArticles } from '../data/articles';
import { HeroSlider } from '../components/HeroSlider';
import { FloatingActions } from '../components/FloatingActions';
import { Reveal } from '../components/Reveal';
import { StatCounter } from '../components/StatCounter';
import { FounderCard } from '../components/FounderCard';
import { MemberCard } from '../components/MemberCard';
import { ArticleCard } from '../components/ArticleCard';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { CtaSection } from '../components/CtaSection';

const whyJlfBenefits = [
  {
    title: 'Meaningful Business Networking',
    description:
      'Build authentic, long-term peer relationships with committed business owners across Jhunjhunu.',
    icon: Network,
  },
  {
    title: 'Business Referrals',
    description:
      'Exchange trusted, high-intent word-of-mouth referrals backed by personal familiarity and accountability.',
    icon: Share2,
  },
  {
    title: 'Collaboration Opportunities',
    description:
      'Discover complementary ventures and co-create value with entrepreneurs from non-competing sectors.',
    icon: Handshake,
  },
  {
    title: 'Local Brand Promotion',
    description:
      'Amplify Jhunjhunu-based brands and keep commerce, talent, and trust thriving within the local economy.',
    icon: Megaphone,
  },
  {
    title: 'Knowledge Sharing',
    description:
      'Learn practical operational, financial, and leadership insights from fellow business owners.',
    icon: BookOpen,
  },
  {
    title: 'Entrepreneurial Support',
    description:
      'Navigate business challenges with a dependable circle of peers who understand local market realities.',
    icon: ShieldCheck,
  },
  {
    title: 'Relationship Building',
    description:
      'Move beyond transactional introductions to relationships grounded in mutual respect and reliability.',
    icon: HeartHandshake,
  },
  {
    title: 'Collective Growth',
    description:
      'Raise service standards together so every member business—and Jhunjhunu as a whole—advances.',
    icon: TrendingUp,
  },
];

const growthStages = [
  {
    step: '01',
    title: 'Connect',
    detail: 'Meet fellow business owners and entrepreneurs from across Jhunjhunu.',
  },
  {
    step: '02',
    title: 'Build Trust',
    detail: 'Invest in genuine conversations, reliability, and shared local values.',
  },
  {
    step: '03',
    title: 'Collaborate',
    detail: 'Exchange insights, support local initiatives, and explore joint opportunities.',
  },
  {
    step: '04',
    title: 'Refer',
    detail: 'Confidently recommend trusted JLF businesses to clients, family, and peers.',
  },
  {
    step: '05',
    title: 'Grow',
    detail: 'Achieve sustainable business expansion while strengthening Jhunjhunu.',
  },
];

export function HomePage() {
  const location = useLocation();

  usePageMeta({
    title: 'JLF — Jhunjhunu Leaders Forum | Stronger Businesses. Stronger Jhunjhunu.',
    description:
      'Jhunjhunu Leaders Forum (JLF) brings together 50+ business owners and entrepreneurs in Jhunjhunu, Rajasthan to build meaningful relationships, exchange referrals, and grow collectively.',
  });

  useEffect(() => {
    if (location.hash === '#about') {
      const el = document.getElementById('about');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60);
      }
    } else if (location.hash === '#one-to-one') {
      const el = document.getElementById('one-to-one');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60);
      }
    }
  }, [location.hash]);

  const featuredMembers = membersData.filter((m) => m.featured);
  const communityPreview = membersData.slice(0, 6);
  const previewArticles = networkingArticles.filter((a) => a.featuredOnHome).slice(0, 6);

  return (
    <div>
      {/* SECTION 1 — HERO SLIDER */}
      <HeroSlider />

      {/* SECTION 2 — JLF AT A GLANCE */}
      <section className="border-b border-[#262D36] bg-[#14191F] py-14 text-[#FAF8F4] sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
            <div className="border-l border-[#B8862D]/50 pl-5">
              <p className="font-serif text-3xl font-semibold text-[#D4A853] sm:text-4xl">
                <StatCounter target={50} suffix="+" />
              </p>
              <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#D7DCE2]">
                Business Members
              </p>
            </div>

            <div className="border-l border-[#B8862D]/50 pl-5">
              <p className="font-serif text-2xl font-semibold text-[#FAF8F4] sm:text-3xl">
                <StatCounter staticLabel="Multiple" />
              </p>
              <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#D7DCE2]">
                Business Industries
              </p>
            </div>

            <div className="border-l border-[#B8862D]/50 pl-5">
              <p className="font-serif text-2xl font-semibold text-[#FAF8F4] sm:text-3xl">
                <StatCounter staticLabel="One" />
              </p>
              <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#D7DCE2]">
                Growing Business Community
              </p>
            </div>

            <div className="border-l border-[#B8862D]/50 pl-5">
              <p className="font-serif text-2xl font-semibold text-[#D4A853] sm:text-3xl">
                <StatCounter staticLabel="One-to-One" />
              </p>
              <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#D7DCE2]">
                Business Meetings
              </p>
            </div>

            <div className="col-span-2 border-l border-[#B8862D]/50 pl-5 md:col-span-1">
              <p className="font-serif text-2xl font-semibold text-[#FAF8F4] sm:text-3xl">
                <StatCounter staticLabel="Peer" />
              </p>
              <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#D7DCE2]">
                Referrals &amp; Collaborations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — ABOUT JLF */}
      <section id="about" className="scroll-mt-20 border-b border-[#E2DDD3] bg-[#FAF8F4] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden border border-[#E2DDD3] bg-[#F2EFE9]">
                <img
                  src="/images/hero-forum.jpg"
                  alt="Jhunjhunu Leaders Forum entrepreneurs collaborating around a conference table"
                  loading="lazy"
                  className="aspect-[4/4.6] w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delayMs={100}>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
                About JLF
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#14191F] sm:text-4xl">
                A Collective Platform for Jhunjhunu&apos;s Entrepreneurs
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#525B66]">
                <p>
                  <strong className="font-semibold text-[#14191F]">
                    JLF — Jhunjhunu Leaders Forum
                  </strong>{' '}
                  is a business networking community bringing together approximately 50 business
                  owners and entrepreneurs across diverse industries in Jhunjhunu, Rajasthan.
                </p>
                <p>
                  Created with the conviction that local enterprises thrive best when they stand
                  together, JLF provides a structured, trustworthy environment where entrepreneurs
                  build genuine relationships rather than transactional contacts.
                </p>
                <p>
                  Through regular interaction, peer knowledge sharing, and mutual referrals, members
                  help each other win new opportunities, elevate local brand visibility, and
                  strengthen Jhunjhunu&apos;s commercial ecosystem as a whole.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#E2DDD3] pt-7 sm:grid-cols-3">
                <div>
                  <Users className="h-5 w-5 text-[#B8862D]" />
                  <h3 className="mt-2.5 font-serif text-lg font-semibold text-[#14191F]">
                    Peer Trust
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#525B66]">
                    Relationships built on integrity, familiarity, and shared local pride.
                  </p>
                </div>
                <div>
                  <Handshake className="h-5 w-5 text-[#B8862D]" />
                  <h3 className="mt-2.5 font-serif text-lg font-semibold text-[#14191F]">
                    Collaboration
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#525B66]">
                    Cross-industry partnerships that create new value for local customers.
                  </p>
                </div>
                <div>
                  <Award className="h-5 w-5 text-[#B8862D]" />
                  <h3 className="mt-2.5 font-serif text-lg font-semibold text-[#14191F]">
                    Local Empowerment
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#525B66]">
                    Championing Jhunjhunu businesses and encouraging collective growth.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 4 — OUR VISION & MISSION */}
      <section className="border-b border-[#E2DDD3] bg-[#F2EFE9] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
                Purpose &amp; Direction
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#14191F] sm:text-4xl">
                Our Vision &amp; Mission
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Vision Block */}
            <Reveal>
              <div className="flex h-full flex-col justify-between border border-[#2A313A] bg-[#14191F] p-8 text-[#FAF8F4] sm:p-11">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4A853]">
                      Our Vision
                    </span>
                    <Compass className="h-5 w-5 text-[#D4A853]" />
                  </div>
                  <div className="my-6 h-px w-14 bg-[#B8862D]" />
                  <p className="font-serif text-2xl font-medium leading-relaxed text-[#FAF8F4] sm:text-[1.65rem]">
                    &ldquo;To create a thriving and supportive network of Jhunjhunu&apos;s business
                    leaders where local entrepreneurs can grow, innovate, and succeed
                    together.&rdquo;
                  </p>
                </div>
                <p className="mt-8 text-xs uppercase tracking-[0.15em] text-[#8C95A0]">
                  Jhunjhunu Leaders Forum
                </p>
              </div>
            </Reveal>

            {/* Mission Block */}
            <Reveal delayMs={120}>
              <div className="flex h-full flex-col justify-between border border-[#E2DDD3] bg-[#FAF8F4] p-8 text-[#14191F] sm:p-11">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
                      Our Mission
                    </span>
                    <Target className="h-5 w-5 text-[#B8862D]" />
                  </div>
                  <div className="my-6 h-px w-14 bg-[#B8862D]" />
                  <p className="font-serif text-2xl font-medium leading-relaxed text-[#14191F] sm:text-[1.65rem]">
                    &ldquo;To promote local businesses and brands of Jhunjhunu, foster business
                    collaboration and referrals, and empower entrepreneurs to achieve greater
                    success.&rdquo;
                  </p>
                </div>
                <p className="mt-8 text-xs uppercase tracking-[0.15em] text-[#525B66]">
                  Collective Growth &amp; Local Pride
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 5 — MEET OUR FOUNDERS */}
      <section className="border-b border-[#E2DDD3] bg-[#FAF8F4] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
                  Leadership
                </span>
                <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#14191F] sm:text-4xl">
                  Meet Our Founders
                </h2>
                <p className="mt-3 text-base text-[#525B66]">
                  Guiding Jhunjhunu Leaders Forum with a shared commitment to local entrepreneurship
                  and collaborative business growth.
                </p>
              </div>
              <Link
                to="/founders"
                className="inline-flex items-center gap-2 border border-[#14191F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F] transition-colors hover:bg-[#14191F] hover:text-[#FAF8F4]"
              >
                <span>Meet Our Leadership</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {foundersData.map((founder, idx) => (
              <Reveal key={founder.id} delayMs={idx * 90}>
                <FounderCard founder={founder} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — OUR BUSINESS COMMUNITY */}
      <section className="border-b border-[#E2DDD3] bg-[#F2EFE9] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
                  Our Business Community
                </span>
                <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#14191F] sm:text-4xl">
                  Local Businesses. Shared Success.
                </h2>
                <p className="mt-3 text-base text-[#525B66]">
                  Discover the businesses, brands, and entrepreneurs that make up the Jhunjhunu
                  Leaders Forum community.
                </p>
              </div>
              <Link
                to="/members"
                className="inline-flex items-center gap-2 bg-[#14191F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] transition-colors hover:bg-[#1B3B36]"
              >
                <span>Explore All Members</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {communityPreview.map((member, idx) => (
              <Reveal key={member.id} delayMs={idx * 70}>
                <MemberCard member={member} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 — WHY JLF? */}
      <section className="border-b border-[#E2DDD3] bg-[#FAF8F4] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
                Member Value
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#14191F] sm:text-4xl">
                Why JLF?
              </h2>
              <p className="mt-3 text-base text-[#525B66]">
                Every aspect of Jhunjhunu Leaders Forum is structured around practical, long-term
                value for local business owners.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 border-l border-t border-[#E2DDD3] sm:grid-cols-2 lg:grid-cols-4">
            {whyJlfBenefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <Reveal key={benefit.title} delayMs={idx * 40}>
                  <div className="flex h-full flex-col border-b border-r border-[#E2DDD3] bg-[#FAF8F4] p-7 transition-colors duration-200 hover:bg-[#F2EFE9]/60">
                    <div className="flex h-10 w-10 items-center justify-center border border-[#B8862D]/50 bg-[#F2EFE9] text-[#8A631E]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-[#14191F]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#525B66]">
                      {benefit.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8 — NETWORKING & BUSINESS GROWTH */}
      <section className="border-b border-[#262D36] bg-[#1B3B36] py-20 text-[#FAF8F4] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4A853]">
                Our Philosophy in Action
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#FAF8F4] sm:text-4xl">
                How Meaningful Connections Drive Collective Growth
              </h2>
              <p className="mt-3 text-base text-[#D7DCE2]">
                Businesses grow stronger when entrepreneurs support one another. At JLF, every
                connection follows a purposeful progression from introduction to shared success.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {growthStages.map((stage, idx) => (
              <Reveal key={stage.step} delayMs={idx * 70}>
                <div className="group relative flex h-full flex-col border border-[#FAF8F4]/15 bg-[#14191F]/55 p-6 transition-colors duration-300 hover:border-[#D4A853]/70 hover:bg-[#14191F]/80">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl font-semibold text-[#D4A853]">
                      {stage.step}
                    </span>
                    {idx < growthStages.length - 1 && (
                      <ArrowRight className="hidden h-4 w-4 text-[#D4A853]/70 lg:block" />
                    )}
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-[#FAF8F4]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B6BEC7]">{stage.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8B — ONE-TO-ONE MEETINGS */}
      <section id="one-to-one" className="scroll-mt-20 border-b border-[#E2DDD3] bg-[#F2EFE9] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
                One-to-One Business Meetings
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#14191F] sm:text-4xl">
                One-to-One Meetings. Meaningful Business Connections.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#525B66]">
                JLF encourages meaningful one-to-one interactions among its members, helping
                entrepreneurs understand each other&apos;s businesses, build stronger
                relationships, identify collaboration opportunities, and create valuable business
                connections.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {[
                  'Personal business introductions',
                  'Understanding fellow members’ businesses',
                  'Building trust and relationships',
                  'Identifying collaboration opportunities',
                  'Sharing meaningful referrals',
                  'Strengthening the JLF business network',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 border border-[#E2DDD3] bg-[#FAF8F4] px-4 py-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8862D]" />
                    <span className="text-sm font-medium text-[#14191F]">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/members"
                  className="inline-flex items-center gap-2 bg-[#14191F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] transition-colors hover:bg-[#1B3B36]"
                >
                  <span>Connect With Members</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/networking-tips/building-meaningful-business-relationships"
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8A631E] transition-colors hover:text-[#14191F]"
                >
                  Read Relationship Guide →
                </Link>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delayMs={100}>
              <div className="relative">
                <div className="overflow-hidden border border-[#E2DDD3] bg-[#14191F]">
                  <img
                    src="/images/about-collaboration.jpg"
                    alt="Two business owners in a one-to-one meeting discussing services and collaboration"
                    loading="lazy"
                    className="aspect-[16/11] w-full object-cover"
                  />
                </div>
                <div className="border-x border-b border-[#E2DDD3] bg-[#FAF8F4] p-6 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A631E]">
                    Connections Beyond the Meetings
                  </p>
                  <p className="mt-2 font-serif text-lg leading-relaxed text-[#14191F]">
                    Real business trust grows when entrepreneurs sit together, learn each
                    other&apos;s craft firsthand, and become confident advocates for one another
                    across Jhunjhunu.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 9 — NETWORKING TIPS PREVIEW */}
      <section className="border-b border-[#E2DDD3] bg-[#FAF8F4] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
                  Knowledge &amp; Etiquette
                </span>
                <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#14191F] sm:text-4xl">
                  Networking Tips for Business Leaders
                </h2>
                <p className="mt-3 text-base text-[#525B66]">
                  Practical insights to help entrepreneurs communicate clearly, build trust, and
                  give high-value referrals.
                </p>
              </div>
              <Link
                to="/networking-tips"
                className="inline-flex items-center gap-2 border border-[#14191F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F] transition-colors hover:bg-[#14191F] hover:text-[#FAF8F4]"
              >
                <span>All Networking Tips</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {previewArticles.map((article, idx) => (
              <Reveal key={article.id} delayMs={idx * 60}>
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — FEATURED MEMBERS */}
      <section className="border-b border-[#E2DDD3] bg-[#F2EFE9] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
                Member Spotlight
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#14191F] sm:text-4xl">
                Featured Member Enterprises
              </h2>
              <p className="mt-3 text-base text-[#525B66]">
                Highlighting established enterprises within Jhunjhunu Leaders Forum.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 space-y-8">
            {featuredMembers.map((member, idx) => (
              <Reveal key={member.id} delayMs={idx * 90}>
                <article className="grid grid-cols-1 overflow-hidden border border-[#E2DDD3] bg-[#FAF8F4] lg:grid-cols-12">
                  <div
                    className={`aspect-[16/10] bg-[#14191F] lg:col-span-5 lg:aspect-auto ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    {member.image && (
                      <img
                        src={member.image}
                        alt={member.businessName}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>

                  <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A631E]">
                      {member.category}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#14191F] sm:text-3xl">
                      {member.businessName}
                    </h3>
                    {member.memberName && (
                      <p className="mt-1.5 text-sm font-medium text-[#525B66]">
                        {member.memberName}
                        {member.associatedLeadershipRole
                          ? ` · ${member.associatedLeadershipRole}`
                          : ''}
                      </p>
                    )}

                    <p className="mt-4 text-sm leading-relaxed text-[#525B66] sm:text-base">
                      {member.description}
                    </p>

                    <div className="mt-7">
                      <Link
                        to={`/members/${member.slug}`}
                        className="inline-flex items-center gap-2 bg-[#14191F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] transition-colors hover:bg-[#1B3B36]"
                      >
                        <span>Explore Business</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 — TESTIMONIALS (Hidden until real member testimonials are provided) */}
      <TestimonialsSection />

      {/* SECTION 12 — CALL TO ACTION */}
      <CtaSection />

      {/* FLOATING QUICK ACTIONS */}
      <FloatingActions />
    </div>
  );
}
