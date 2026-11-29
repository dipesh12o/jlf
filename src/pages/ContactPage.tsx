import { useSearchParams } from 'react-router-dom';
import { MapPin, Users, Handshake, Ticket } from 'lucide-react';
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
      {/* Header */}
      <section className="border-b border-[#E2DDD3] bg-[#F2EFE9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
            Get in Touch
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#14191F] sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525B66] sm:text-lg">
            Whether you are a local entrepreneur in Jhunjhunu interested in learning more about JLF,
            seeking a collaboration, or looking to connect with a member business, we welcome your
            message.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="border-b border-[#E2DDD3] bg-[#FAF8F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Info Column */}
            <Reveal className="lg:col-span-5">
              <div className="space-y-6">
                <div className="border border-[#E2DDD3] bg-[#F2EFE9] p-7">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A631E]">
                    Jhunjhunu Leaders Forum
                  </span>
                  <h2 className="mt-2 font-serif text-2xl font-semibold text-[#14191F]">
                    Stronger Businesses. Stronger Jhunjhunu.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#525B66]">
                    JLF is a business networking community of approximately 50 business owners and
                    entrepreneurs across Jhunjhunu, Rajasthan, committed to mutual trust,
                    referrals, and collective growth.
                  </p>
                </div>

                <div className="border border-[#E2DDD3] bg-[#FAF8F4] p-7 space-y-5">
                  <div className="flex items-start gap-3.5">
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

                  <div className="flex items-start gap-3.5 border-t border-[#E2DDD3] pt-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#B8862D]/50 bg-[#F2EFE9] text-[#8A631E]">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#14191F]">Community</h3>
                      <p className="mt-1 text-sm text-[#525B66]">
                        50+ Business Members across multiple industries
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-[#E2DDD3] pt-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#B8862D]/50 bg-[#F2EFE9] text-[#8A631E]">
                      <Handshake className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#14191F]">
                        Inquiries &amp; Collaborations
                      </h3>
                      <p className="mt-1 text-sm text-[#525B66]">
                        Use the inquiry form to reach the JLF leadership and coordination team.
                      </p>
                    </div>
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
