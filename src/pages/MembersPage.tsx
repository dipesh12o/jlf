import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { getMemberCategories, membersData } from '../data/members';
import { MemberCard } from '../components/MemberCard';
import { Reveal } from '../components/Reveal';
import { CtaSection } from '../components/CtaSection';

const PAGE_SIZE = 9;

export function MembersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [leadershipOnly, setLeadershipOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const directoryTopRef = useRef<HTMLDivElement | null>(null);

  usePageMeta({
    title: 'Exclusive Members | JLF — Jhunjhunu Leaders Forum',
    description:
      'Explore the Exclusive Members directory of Jhunjhunu Leaders Forum (JLF). Search businesses, categories, services, and connect with entrepreneurs in Jhunjhunu, Rajasthan.',
  });

  const categories = useMemo(() => ['All', ...getMemberCategories()], []);

  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return membersData.filter((m) => {
      const matchesLeadership = !leadershipOnly || Boolean(m.associatedLeadershipRole);
      const matchesCategory = selectedCategory === 'All' || m.category === selectedCategory;
      const matchesQuery =
        !q ||
        m.businessName.toLowerCase().includes(q) ||
        (m.additionalBusinesses &&
          m.additionalBusinesses.some((b) => b.toLowerCase().includes(q))) ||
        (m.brandName && m.brandName.toLowerCase().includes(q)) ||
        (m.memberName && m.memberName.toLowerCase().includes(q)) ||
        (m.additionalMembers &&
          m.additionalMembers.some((name) => name.toLowerCase().includes(q))) ||
        (m.profession && m.profession.toLowerCase().includes(q)) ||
        m.category.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.services.some((s) => s.toLowerCase().includes(q)) ||
        (m.brandsCarried && m.brandsCarried.toLowerCase().includes(q)) ||
        (m.address && m.address.toLowerCase().includes(q)) ||
        (m.branches && m.branches.some((b) => b.toLowerCase().includes(q))) ||
        (m.location && m.location.toLowerCase().includes(q));

      return matchesLeadership && matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory, leadershipOnly]);

  const totalPages = Math.max(1, Math.ceil(filteredMembers.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedMembers = filteredMembers.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    directoryTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setLeadershipOnly(false);
    setCurrentPage(1);
  };

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E2DDD3] bg-[#F2EFE9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
            Business Directory
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#14191F] sm:text-5xl">
            Exclusive Members
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525B66] sm:text-lg">
            Discover the businesses, brands, and entrepreneurs of Jhunjhunu Leaders Forum. Search
            by business name, member, category, or service.
          </p>
        </div>
      </section>

      {/* Search & Category Filters */}
      <section className="sticky top-20 z-30 border-b border-[#E2DDD3] bg-[#FAF8F4]/95 py-5 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12 lg:items-center">
            {/* Search Input */}
            <div className="relative lg:col-span-5">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#525B66]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search business, member name, category, or keyword..."
                aria-label="Search JLF members directory"
                className="w-full border border-[#E2DDD3] bg-white py-3 pl-10 pr-10 text-sm text-[#14191F] placeholder:text-[#8C95A0] focus:border-[#B8862D] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#525B66] hover:text-[#14191F]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Category Select Dropdown */}
            <div className="relative lg:col-span-4">
              <label htmlFor="category-filter" className="sr-only">
                Filter by Business Category
              </label>
              <select
                id="category-filter"
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full appearance-none border border-[#E2DDD3] bg-white py-3 pl-4 pr-10 text-sm font-medium text-[#14191F] focus:border-[#B8862D] focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All' ? `All Categories (${categories.length - 1})` : cat}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#525B66]" />
            </div>

            {/* Quick Scope Filter */}
            <div className="flex items-center gap-2 lg:col-span-3 lg:justify-end">
              <button
                type="button"
                onClick={() => {
                  setLeadershipOnly(false);
                  setCurrentPage(1);
                }}
                className={`flex-1 border px-3.5 py-3 text-xs font-semibold uppercase tracking-[0.08em] transition-colors lg:flex-none ${
                  !leadershipOnly
                    ? 'border-[#14191F] bg-[#14191F] text-[#FAF8F4]'
                    : 'border-[#E2DDD3] bg-white text-[#525B66] hover:border-[#B8862D]'
                }`}
              >
                All ({membersData.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setLeadershipOnly(true);
                  setCurrentPage(1);
                }}
                className={`flex-1 border px-3.5 py-3 text-xs font-semibold uppercase tracking-[0.08em] transition-colors lg:flex-none ${
                  leadershipOnly
                    ? 'border-[#14191F] bg-[#14191F] text-[#FAF8F4]'
                    : 'border-[#E2DDD3] bg-white text-[#525B66] hover:border-[#B8862D]'
                }`}
              >
                Leadership
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Directory Grid */}
      <section ref={directoryTopRef} className="scroll-mt-36 border-b border-[#E2DDD3] bg-[#FAF8F4] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
            <p className="text-sm text-[#525B66]">
              Showing <span className="font-semibold text-[#14191F]">{filteredMembers.length}</span>{' '}
              {filteredMembers.length === 1 ? 'member business' : 'member businesses'}
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
            </p>
            {(searchQuery || selectedCategory !== 'All' || leadershipOnly) && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8A631E] hover:underline"
              >
                Clear All Filters
              </button>
            )}
          </div>

          {paginatedMembers.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {paginatedMembers.map((member, idx) => (
                  <Reveal key={member.id} delayMs={(idx % 3) * 60}>
                    <MemberCard member={member} />
                  </Reveal>
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <nav
                  aria-label="Member directory pagination"
                  className="mt-12 flex flex-wrap items-center justify-center gap-2 border-t border-[#E2DDD3] pt-8"
                >
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => handlePageChange(Math.max(1, safePage - 1))}
                    className="inline-flex items-center gap-1 border border-[#E2DDD3] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#14191F] transition-colors hover:border-[#B8862D] disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Prev</span>
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => handlePageChange(page)}
                      aria-current={page === safePage ? 'page' : undefined}
                      className={`h-9 w-9 border text-xs font-semibold transition-colors ${
                        page === safePage
                          ? 'border-[#14191F] bg-[#14191F] text-[#FAF8F4]'
                          : 'border-[#E2DDD3] bg-white text-[#525B66] hover:border-[#B8862D]'
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() => handlePageChange(Math.min(totalPages, safePage + 1))}
                    className="inline-flex items-center gap-1 border border-[#E2DDD3] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#14191F] transition-colors hover:border-[#B8862D] disabled:opacity-40"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </nav>
              )}
            </>
          ) : (
            <div className="border border-[#E2DDD3] bg-[#F2EFE9]/50 p-12 text-center">
              <p className="font-serif text-xl font-semibold text-[#14191F]">
                No matching businesses found
              </p>
              <p className="mt-2 text-sm text-[#525B66]">
                Try adjusting your search keywords or selecting a different category.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 border border-[#14191F] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F] transition-colors hover:bg-[#14191F] hover:text-[#FAF8F4]"
              >
                Reset Directory Filters
              </button>
            </div>
          )}

          {/* Directory Onboarding Note */}
          <div className="mt-14 border border-[#E2DDD3] bg-[#F2EFE9] p-7 sm:flex sm:items-center sm:justify-between sm:p-9">
            <div className="max-w-xl">
              <h2 className="font-serif text-xl font-semibold text-[#14191F]">
                Are you a JLF member updating your business profile?
              </h2>
              <p className="mt-1.5 text-sm text-[#525B66]">
                Reach out to submit or update your business details, logo, branches, and services
                in the JLF directory.
              </p>
            </div>
            <Link
              to="/contact"
              className="mt-5 inline-flex shrink-0 items-center justify-center bg-[#14191F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] transition-colors hover:bg-[#1B3B36] sm:mt-0"
            >
              Submit Profile Details
            </Link>
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
