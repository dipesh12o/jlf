import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { networkingArticles } from '../data/articles';
import { ArticleCard } from '../components/ArticleCard';
import { CtaSection } from '../components/CtaSection';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = networkingArticles.find((a) => a.slug === slug);

  usePageMeta({
    title: article
      ? `${article.title} | Networking Tips — JLF`
      : 'Article Not Found | JLF',
    description:
      article?.summary ?? 'Practical business networking insights from Jhunjhunu Leaders Forum.',
  });

  if (!article) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-serif text-3xl font-semibold text-[#14191F]">Article Not Found</h1>
        <p className="mt-3 text-sm text-[#525B66]">
          The networking guide you are looking for could not be found.
        </p>
        <Link
          to="/networking-tips"
          className="mt-7 inline-flex items-center gap-2 bg-[#14191F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Networking Tips</span>
        </Link>
      </section>
    );
  }

  const relatedArticles = networkingArticles
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

  return (
    <div>
      <article className="border-b border-[#E2DDD3] bg-[#FAF8F4] py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            to="/networking-tips"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#525B66] transition-colors hover:text-[#14191F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Networking Tips</span>
          </Link>

          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs">
            <span className="border border-[#B8862D]/50 bg-[#F2EFE9] px-3 py-1 font-semibold uppercase tracking-[0.12em] text-[#8A631E]">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#525B66]">
              <Clock className="h-3.5 w-3.5" />
              {article.readTime}
            </span>
          </div>

          <h1 className="mt-5 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#14191F] sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-[#525B66]">{article.summary}</p>

          {/* Key Takeaways */}
          <div className="mt-9 border border-[#E2DDD3] bg-[#F2EFE9] p-6 sm:p-8">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#8A631E]">
              Key Takeaways
            </h2>
            <ul className="mt-4 space-y-3">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[#14191F]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8862D]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Body */}
          <div className="mt-10 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-2xl font-semibold text-[#14191F]">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 text-base leading-relaxed text-[#525B66]">
                  {section.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="border-b border-[#E2DDD3] bg-[#F2EFE9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-semibold text-[#14191F] sm:text-3xl">
            Continue Reading
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedArticles.map((rel) => (
              <ArticleCard key={rel.id} article={rel} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
