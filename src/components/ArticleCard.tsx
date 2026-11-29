import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import type { NetworkingArticle } from '../data/articles';

interface ArticleCardProps {
  article: NetworkingArticle;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="group flex h-full flex-col border border-[#E2DDD3] bg-[#FAF8F4] p-6 sm:p-7 transition-all duration-300 hover:border-[#B8862D]/80 hover:shadow-[0_10px_28px_rgba(20,25,31,0.05)]">
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="border border-[#B8862D]/40 bg-[#F2EFE9] px-2.5 py-1 font-semibold uppercase tracking-[0.1em] text-[#8A631E]">
          {article.category}
        </span>
        <span className="inline-flex items-center gap-1 text-[#525B66]">
          <Clock className="h-3.5 w-3.5" />
          {article.readTime}
        </span>
      </div>

      <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-[#14191F] transition-colors group-hover:text-[#8A631E]">
        <Link to={`/networking-tips/${article.slug}`}>{article.title}</Link>
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-[#525B66]">{article.summary}</p>

      <div className="mt-6 border-t border-[#E2DDD3] pt-4">
        <Link
          to={`/networking-tips/${article.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F] transition-colors hover:text-[#8A631E]"
        >
          <span>Read More</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
