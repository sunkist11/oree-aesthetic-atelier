import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES, JOURNAL_MARQUEE_KEYWORDS } from '../content';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

export function JournalPage() {
  return (
    <div className="pt-24 md:pt-32">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pb-20 md:pb-24">
        <Reveal className="pb-12 border-b border-[#D9CFC3] max-w-2xl space-y-4">
          <p className="text-xs tracking-[0.24em] text-[#5E6B55]">JOURNAL</p>
          <h1 className="font-serif-ko text-[clamp(2rem,5vw,3.9rem)] font-light leading-[1.12] tracking-[0.02em] text-[#3B2F2A]">
            Quiet Notes on Daily Rituals
          </h1>
          <p className="font-serif-ko text-sm sm:text-base font-light text-[#5C4E47] leading-relaxed">
            계절의 흐름과 일상 세안, 보습 습관을 차분하게 정리한 오레의 정보성 아카이브입니다.
          </p>
        </Reveal>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {JOURNAL_ARTICLES.map((article, idx) => (
            <Reveal key={article.slug} delay={idx * 0.08}>
              <article className="h-full flex flex-col border border-[#D9CFC3] bg-[#F6F2EC] group">
                <Link
                  to={`/journal/${article.slug}`}
                  className="block aspect-[4/3] overflow-hidden bg-[#E8DFD3]"
                >
                  <ResilientImage
                    src={article.image}
                    alt={article.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs tracking-[0.14em] text-[#6E5F58] tabular-nums mb-3">
                      <span>{article.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedAt}</span>
                    </div>
                    <h2 className="font-serif-ko text-xl font-normal text-[#3B2F2A] group-hover:text-[#5E6B55] transition-colors">
                      <Link to={`/journal/${article.slug}`}>{article.title}</Link>
                    </h2>
                    <p className="mt-1 font-display text-base italic text-[#6E5F58]">
                      {article.titleEn}
                    </p>
                    <p className="mt-3.5 text-sm text-[#5C4E47] leading-[1.8]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#D9CFC3]/80 flex items-center justify-between text-xs text-[#6E5F58]">
                    <span className="tabular-nums">검토일 {article.reviewedAt}</span>
                    <Link
                      to={`/journal/${article.slug}`}
                      className="inline-flex items-center gap-1.5 min-h-[44px] tracking-[0.12em] text-[#3B2F2A] hover:text-[#5E6B55] transition-colors"
                    >
                      <span>글 읽기</span>
                      <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Marquee Ribbon */}
      <div
        aria-label="저널 키워드"
        className="py-6 border-t border-[#D9CFC3] overflow-hidden oree-marquee-wrapper bg-[#EFE9DF]"
      >
        <div className="oree-marquee-track">
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} aria-hidden={dupIdx === 1} className="flex items-center shrink-0">
              {JOURNAL_MARQUEE_KEYWORDS.map((keyword) => (
                <span
                  key={`${dupIdx}-${keyword}`}
                  className="inline-flex items-center font-display text-2xl sm:text-3xl font-light tracking-[0.14em] text-[#3B2F2A]/75 whitespace-nowrap"
                >
                  <span className="px-6 sm:px-8">{keyword}</span>
                  <span className="text-[#A3AE9A] text-lg" aria-hidden="true">
                    ·
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
