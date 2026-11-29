import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { getArticleCategories, networkingArticles } from '../data/articles';
import { ArticleCard } from '../components/ArticleCard';
import { Reveal } from '../components/Reveal';
import { CtaSection } from '../components/CtaSection';

export function NetworkingTipsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  usePageMeta({
    title: 'Networking Tips | JLF — Jhunjhunu Leaders Forum',
    description:
      'Practical business networking guides for entrepreneurs in Jhunjhunu: introductions, referrals, meeting etiquette, follow-up, and building trust.',
  });

  const categories = useMemo(() => ['All', ...getArticleCategories()], []);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return networkingArticles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E2DDD3] bg-[#F2EFE9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
            Business Knowledge &amp; Etiquette
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#14191F] sm:text-5xl">
            Networking Tips
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525B66] sm:text-lg">
            Practical frameworks and principles to help local entrepreneurs build deeper trust,
            communicate with clarity, and generate meaningful referrals.
          </p>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section className="border-b border-[#E2DDD3] bg-[#FAF8F4] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#525B66]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search networking topics..."
                aria-label="Search networking tips"
                className="w-full border border-[#E2DDD3] bg-white py-3 pl-10 pr-10 text-sm text-[#14191F] placeholder:text-[#8C95A0] focus:border-[#B8862D] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#525B66] hover:text-[#14191F]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic category">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                      active
                        ? 'border-[#14191F] bg-[#14191F] text-[#FAF8F4]'
                        : 'border-[#E2DDD3] bg-white text-[#525B66] hover:border-[#B8862D] hover:text-[#14191F]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="border-b border-[#E2DDD3] bg-[#FAF8F4] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article, idx) => (
                <Reveal key={article.id} delayMs={idx * 50}>
                  <ArticleCard article={article} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="border border-[#E2DDD3] bg-[#F2EFE9]/50 p-12 text-center">
              <p className="font-serif text-xl font-semibold text-[#14191F]">
                No matching articles found
              </p>
              <p className="mt-2 text-sm text-[#525B66]">
                Try clearing your search or selecting a different topic category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-5 border border-[#14191F] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F] transition-colors hover:bg-[#14191F] hover:text-[#FAF8F4]"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
