import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

interface NavItem {
  label: string;
  to: string;
  hashTarget?: string;
}

const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/#about', hashTarget: 'about' },
  { label: 'Our Leadership', to: '/founders' },
  { label: 'Networking', to: '/#networking', hashTarget: 'networking' },
  { label: 'Members', to: '/members' },
  { label: 'Events', to: '/events' },
  { label: 'Rules', to: '/rules' },
  { label: 'Contact Us', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hashTarget: string,
    to: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById(hashTarget);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        window.history.replaceState(null, '', to);
        return;
      }
    }
    navigate(to);
  };

  const isActive = (item: NavItem) => {
    if (item.hashTarget) {
      return location.pathname === '/' && location.hash === `#${item.hashTarget}`;
    }
    if (item.to === '/') {
      return location.pathname === '/' && !location.hash;
    }
    return location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#E2DDD3] bg-[#FAF8F4]/95 shadow-[0_1px_12px_rgba(20,25,31,0.05)] backdrop-blur-md'
          : 'border-b border-[#E2DDD3]/70 bg-[#FAF8F4]/92 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8862D]"
          aria-label="JLF — Jhunjhunu Leaders Forum Home"
        >
          <img
            src="/images/jlf-logo.png"
            alt="Jhunjhunu Leaders Forum logo"
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main Navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {navItems.map((item) => {
            const active = isActive(item);
            if (item.hashTarget) {
              return (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={(e) => handleHashClick(e, item.hashTarget!, item.to)}
                  className={`relative whitespace-nowrap px-2.5 py-2 text-[12.5px] font-medium tracking-wide transition-colors duration-200 xl:px-3 xl:text-[13px] ${
                    active ? 'text-[#14191F]' : 'text-[#525B66] hover:text-[#14191F]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-2.5 bottom-0.5 h-[1.5px] origin-left bg-[#B8862D] transition-transform duration-200 xl:inset-x-3 ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            }

            return (
              <Link
                key={item.label}
                to={item.to}
                className={`relative whitespace-nowrap px-2.5 py-2 text-[12.5px] font-medium tracking-wide transition-colors duration-200 xl:px-3 xl:text-[13px] ${
                  active ? 'text-[#14191F]' : 'text-[#525B66] hover:text-[#14191F]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-2.5 bottom-0.5 h-[1.5px] origin-left bg-[#B8862D] transition-transform duration-200 xl:inset-x-3 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            );
          })}

          <Link
            to="/join"
            className="ml-2 shrink-0 whitespace-nowrap bg-[#14191F] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] transition-colors hover:bg-[#1B3B36]"
          >
            Join JLF
          </Link>
        </nav>

        {/* Mobile Actions & Hamburger */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <Link
            to="/join"
            className="bg-[#14191F] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FAF8F4]"
          >
            Join JLF
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#E2DDD3] bg-[#FAF8F4] text-[#14191F] transition-colors hover:border-[#B8862D]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-[#E2DDD3] bg-[#FAF8F4] transition-all duration-300 ease-out lg:hidden ${
          mobileOpen ? 'max-h-[520px] opacity-100' : 'max-h-0 border-t-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6">
          {navItems.map((item) => {
            const active = isActive(item);
            if (item.hashTarget) {
              return (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={(e) => handleHashClick(e, item.hashTarget!, item.to)}
                  className={`border-b border-[#E2DDD3]/60 py-3 text-sm font-medium transition-colors ${
                    active ? 'text-[#8A631E]' : 'text-[#14191F] hover:text-[#8A631E]'
                  }`}
                >
                  {item.label}
                </a>
              );
            }

            return (
              <Link
                key={item.label}
                to={item.to}
                className={`border-b border-[#E2DDD3]/60 py-3 text-sm font-medium transition-colors ${
                  active ? 'text-[#8A631E]' : 'text-[#14191F] hover:text-[#8A631E]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/join"
            className="mt-3 bg-[#14191F] py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4]"
          >
            Join JLF — Membership Application
          </Link>
        </nav>
      </div>
    </header>
  );
}
