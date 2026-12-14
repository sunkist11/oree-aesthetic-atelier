import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BRAND, JOURNAL_ARTICLES } from '../content';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

export function JournalDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="pt-32 pb-28 max-w-[900px] mx-auto px-5 sm:px-8 text-center space-y-6">
        <p className="text-xs tracking-[0.24em] text-[#5E6B55]">JOURNAL NOT FOUND</p>
        <h1 className="font-serif-ko text-[clamp(1.75rem,4vw,2.5rem)] font-light text-[#3B2F2A]">
          요청하신 글을 찾을 수 없습니다
        </h1>
        <Link
          to="/journal"
          className="inline-flex items-center gap-2 min-h-[46px] px-7 bg-[#3B2F2A] text-[#F6F2EC] text-xs tracking-[0.14em]"
        >
          <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
          <span>저널 목록으로 돌아가기</span>
        </Link>
      </div>
    );
  }

  const otherArticles = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug);

  return (
    <article className="pt-24 md:pt-32 pb-24 md:pb-32">
      <div className="max-w-[820px] mx-auto px-5 sm:px-8">
        <Link
          to="/journal"
          className="inline-flex items-center gap-2 min-h-[44px] text-xs tracking-[0.14em] text-[#6E5F58] hover:text-[#3B2F2A] transition-colors mb-8"
        >
          <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
          <span>BACK TO JOURNAL</span>
        </Link>

        {/* Article Header */}
        <header className="space-y-4 pb-10 border-b border-[#D9CFC3]">
          <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.16em] text-[#5E6B55] tabular-nums">
            <span>JOURNAL {article.number}</span>
            <span aria-hidden="true">·</span>
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTime}</span>
          </div>
          <h1 className="font-serif-ko text-[clamp(1.75rem,4vw,2.75rem)] font-light text-[#3B2F2A] leading-[1.3]">
            {article.title}
          </h1>
          <p className="font-display text-xl sm:text-2xl italic text-[#6E5F58]">
            {article.titleEn}
          </p>
        </header>

        {/* Featured Editorial Photo */}
        <div className="my-10 aspect-[16/10] overflow-hidden border border-[#D9CFC3] bg-[#E8DFD3]">
          <ResilientImage
            src={article.image}
            alt={article.imageAlt}
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Full-Length Editorial Body */}
        <div className="font-serif-ko font-light space-y-7 text-[15.5px] sm:text-[17px] text-[#3B2F2A]/92 leading-[2.05]">
          {article.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Key Daily Routine Summary */}
        <Reveal className="mt-12 p-7 sm:p-8 border border-[#D9CFC3] bg-[#EFE9DF] space-y-4">
          <p className="text-xs tracking-[0.2em] text-[#5E6B55]">DAILY ROUTINE SUMMARY</p>
          <h2 className="font-serif-ko text-lg font-normal text-[#3B2F2A]">일상 속 핵심 정리</h2>
          <ul className="space-y-2.5 text-sm text-[#5C4E47] leading-relaxed">
            {article.keyTakeaways.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="text-[#5E6B55] shrink-0">—</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Published & Reviewed Dates Footer */}
        <footer className="mt-10 pt-6 border-t border-[#D9CFC3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#6E5F58] tabular-nums">
          <div className="flex items-center gap-4">
            <span>작성일: {article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>검토일: {article.reviewedAt}</span>
          </div>
          <span>일상 홈케어 정보 안내 · {BRAND.disclaimer.individualDifference}</span>
        </footer>

        {/* Other Articles */}
        <section className="mt-16 pt-12 border-t border-[#D9CFC3]">
          <p className="text-xs tracking-[0.22em] text-[#5E6B55] mb-6">MORE FROM JOURNAL</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherArticles.map((other) => (
              <Link
                key={other.slug}
                to={`/journal/${other.slug}`}
                className="p-6 border border-[#D9CFC3] bg-[#F6F2EC] hover:bg-[#EFE9DF] transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="text-xs tracking-[0.14em] text-[#6E5F58] tabular-nums">
                    {other.category} · {other.publishedAt}
                  </span>
                  <h3 className="font-serif-ko text-lg font-normal text-[#3B2F2A]">{other.title}</h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs tracking-[0.12em] text-[#5E6B55]">
                  <span>이어 읽기</span>
                  <ArrowRight size={13} strokeWidth={1.5} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
