import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Ticket, UserPlus } from 'lucide-react';

export function FloatingActions() {
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop & Tablet Floating Quick Actions */}
      <aside
        aria-label="Quick community actions"
        aria-hidden={footerVisible}
        className={`fixed bottom-6 right-5 z-40 hidden flex-col items-end gap-2.5 transition-all duration-300 md:flex ${
          footerVisible ? 'pointer-events-none translate-y-3 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <Link
          to="/networking-tips"
          className="inline-flex items-center gap-2 border border-[#E2DDD3] bg-[#FAF8F4]/95 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F] shadow-[0_6px_20px_rgba(20,25,31,0.12)] backdrop-blur-md transition-colors hover:border-[#B8862D] hover:text-[#8A631E]"
        >
          <BookOpen className="h-3.5 w-3.5 text-[#B8862D]" />
          <span>Blogs</span>
        </Link>

        <Link
          to="/contact?type=visitor-pass"
          className="inline-flex items-center gap-2 border border-[#E2DDD3] bg-[#FAF8F4]/95 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F] shadow-[0_6px_20px_rgba(20,25,31,0.12)] backdrop-blur-md transition-colors hover:border-[#B8862D] hover:text-[#8A631E]"
        >
          <Ticket className="h-3.5 w-3.5 text-[#B8862D]" />
          <span>Visitor Pass</span>
        </Link>

        <Link
          to="/join"
          className="inline-flex items-center gap-2 border border-[#B8862D] bg-[#14191F] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] shadow-[0_8px_24px_rgba(20,25,31,0.2)] transition-colors hover:bg-[#1B3B36]"
        >
          <UserPlus className="h-3.5 w-3.5 text-[#D4A853]" />
          <span>Join JLF</span>
        </Link>
      </aside>

      {/* Mobile Compact Bottom Bar */}
      <nav
        aria-label="Mobile quick actions"
        className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 gap-1.5 border border-[#B8862D]/50 bg-[#14191F]/95 p-1.5 shadow-[0_10px_28px_rgba(20,25,31,0.28)] backdrop-blur-md md:hidden"
      >
        <Link
          to="/networking-tips"
          className="flex items-center justify-center gap-1.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FAF8F4] transition-colors hover:text-[#D4A853]"
        >
          <BookOpen className="h-3.5 w-3.5 text-[#D4A853]" />
          <span>Blogs</span>
        </Link>

        <Link
          to="/contact?type=visitor-pass"
          className="flex items-center justify-center gap-1.5 border-x border-[#2A313A] py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FAF8F4] transition-colors hover:text-[#D4A853]"
        >
          <Ticket className="h-3.5 w-3.5 text-[#D4A853]" />
          <span>Visitor Pass</span>
        </Link>

        <Link
          to="/join"
          className="flex items-center justify-center gap-1.5 bg-[#B8862D] py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#14191F] transition-colors hover:bg-[#D4A853]"
        >
          <UserPlus className="h-3.5 w-3.5" />
          <span>Join JLF</span>
        </Link>
      </nav>
    </>
  );
}
