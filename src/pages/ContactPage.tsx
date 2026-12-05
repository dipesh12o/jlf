import { useSearchParams } from 'react-router-dom';
import { MapPin, Ticket, Mail, Phone, ArrowUpRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { ContactForm } from '../components/ContactForm';
import { Reveal } from '../components/Reveal';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const isVisitorPass = searchParams.get('type') === 'visitor-pass';

  usePageMeta({
    title: isVisitorPass
      ? 'Visitor Pass Request | JLF — Jhunjhunu Leaders Forum'
      : 'Contact Us | JLF — Jhunjhunu Leaders Forum',
    description:
      'Connect with Jhunjhunu Leaders Forum (JLF) in Jhunjhunu, Rajasthan for community inquiries, visitor passes, collaborations, and member connections.',
  });

  return (
    <div>
      {/* Main Content */}
      <section className="border-b border-[#E2DDD3] bg-[#FAF8F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Info Column */}
            <Reveal className="lg:col-span-5">
              <div className="border border-[#E2DDD3] bg-[#FAF8F4] p-7 space-y-5">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A631E]">
                    Official Contact Details
                  </span>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#E2DDD3] pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#B8862D]/50 bg-[#F2EFE9] text-[#8A631E]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg font-semibold text-[#14191F]">Email</h3>
                    <a
                      href="mailto:info@jlfnetwork.com"
                      className="mt-1 inline-block break-all text-sm font-medium text-[#525B66] underline decoration-[#B8862D]/50 underline-offset-4 transition-colors hover:text-[#8A631E]"
                    >
                      info@jlfnetwork.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#E2DDD3] pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#B8862D]/50 bg-[#F2EFE9] text-[#8A631E]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#14191F]">
                      Contact Number
                    </h3>
                    <a
                      href="tel:+917891297173"
                      className="mt-1 inline-block text-sm font-medium text-[#525B66] underline decoration-[#B8862D]/50 underline-offset-4 transition-colors hover:text-[#8A631E]"
                    >
                      +91 7891297173
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#E2DDD3] pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#B8862D]/50 bg-[#F2EFE9] text-[#8A631E]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-5 w-5"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg font-semibold text-[#14191F]">
                      Official Instagram
                    </h3>
                    <a
                      href="https://www.instagram.com/jhunjhunu_leaders_forum/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 break-all text-sm font-medium text-[#525B66] underline decoration-[#B8862D]/50 underline-offset-4 transition-colors hover:text-[#8A631E]"
                    >
                      <span>@jhunjhunu_leaders_forum</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#8A631E]" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#E2DDD3] pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#B8862D]/50 bg-[#F2EFE9] text-[#8A631E]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#14191F]">Location</h3>
                    <p className="mt-1 text-sm text-[#525B66]">
                      Jhunjhunu, Rajasthan, India
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Form Column */}
            <Reveal className="lg:col-span-7" delayMs={80}>
              {isVisitorPass && (
                <div className="mb-6 flex items-start gap-3.5 border border-[#B8862D]/60 bg-[#F2EFE9] p-5">
                  <Ticket className="mt-0.5 h-5 w-5 shrink-0 text-[#8A631E]" />
                  <div>
                    <h2 className="font-serif text-lg font-semibold text-[#14191F]">
                      Visitor Pass Request
                    </h2>
                    <p className="mt-1 text-sm text-[#525B66]">
                      Interested in attending an upcoming Jhunjhunu Leaders Forum gathering as a
                      guest? Share your details below and mention &ldquo;Visitor Pass&rdquo; in
                      your message.
                    </p>
                  </div>
                </div>
              )}
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
