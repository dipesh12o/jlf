import { Link } from 'react-router-dom';
import { MapPin, ArrowUpRight } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#2A313A] bg-[#14191F] pb-16 text-[#FAF8F4] md:pb-0">
      <div className="mx-auto max-w-7xl px-4 pb-5 pt-14 sm:px-6 sm:pb-6 sm:pt-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Organization Summary */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-4">
              <div className="border border-[#B8862D]/50 bg-[#FAF8F4] px-3.5 py-2">
                <img
                  src="/images/jlf-logo.png"
                  alt="Jhunjhunu Leaders Forum logo"
                  className="h-12 w-auto object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-xl font-semibold tracking-tight text-[#FAF8F4]">
                  Jhunjhunu Leaders Forum
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4A853]">
                  Stronger Businesses. Stronger Jhunjhunu.
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#B6BEC7]">
              A trusted business networking community of entrepreneurs and business owners from
              Jhunjhunu, Rajasthan—dedicated to meaningful relationships, referrals, collaboration,
              and collective growth.
            </p>

            <div className="mt-6 flex items-center gap-2.5 text-sm text-[#D7DCE2]">
              <MapPin className="h-4 w-4 shrink-0 text-[#D4A853]" />
              <span>Jhunjhunu, Rajasthan, India</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A853]">
                Organization
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#B6BEC7]">
                <li>
                  <Link to="/" className="transition-colors hover:text-[#FAF8F4]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/#about" className="transition-colors hover:text-[#FAF8F4]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/founders" className="transition-colors hover:text-[#FAF8F4]">
                    Our Leadership
                  </Link>
                </li>
                <li>
                  <Link to="/#networking" className="transition-colors hover:text-[#FAF8F4]">
                    Networking
                  </Link>
                </li>
                <li>
                  <Link to="/rules" className="transition-colors hover:text-[#FAF8F4]">
                    Rules &amp; Regulations
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A853]">
                Community
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#B6BEC7]">
                <li>
                  <Link to="/members" className="transition-colors hover:text-[#FAF8F4]">
                    Exclusive Members
                  </Link>
                </li>
                <li>
                  <Link to="/events" className="transition-colors hover:text-[#FAF8F4]">
                    Events &amp; Activities
                  </Link>
                </li>
                <li>
                  <Link to="/networking-tips" className="transition-colors hover:text-[#FAF8F4]">
                    Networking Tips
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-[#FAF8F4]">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A853]">
                Connect
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#B6BEC7]">
                Interested in learning more about JLF or connecting with our local business
                community?
              </p>
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-1.5 border border-[#B8862D]/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] transition-colors hover:border-[#D4A853] hover:bg-[#B8862D]/15"
              >
                Get in Touch
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#262D36] pt-6 text-xs text-[#8C95A0] sm:flex-row sm:items-center">
          <p>
            © {currentYear} JLF — Jhunjhunu Leaders Forum. All rights reserved.
          </p>
          <p className="tracking-wide">
            Connect · Build Trust · Collaborate · Refer · Grow
          </p>
        </div>

        <div className="mt-4 flex items-center justify-center border-t border-[#20262E] pt-4 text-center text-xs text-[#8C95A0]">
          <p>
            Designed &amp; Developed by{' '}
            <a
              href="https://wa.me/917742111581"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact Dipesh Jangir on WhatsApp"
              className="inline-flex items-center gap-1 font-medium text-[#D4A853] underline decoration-[#B8862D]/50 underline-offset-4 transition-colors hover:text-[#FAF8F4] hover:decoration-[#D4A853]"
            >
              <span>Dipesh Jangir</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
