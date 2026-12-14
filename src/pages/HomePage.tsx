import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  BRAND,
  HOME_COPY,
  JOURNAL_ARTICLES,
  JOURNAL_MARQUEE_KEYWORDS,
  PROGRAMS,
} from '../content';
import { useLanguage } from '../context/LanguageContext';
import { HomeHero } from '../components/HomeHero';
import { PhilosophySection } from '../components/PhilosophySection';
import { NumbersSection } from '../components/NumbersSection';
import { ProgramSliderSection } from '../components/ProgramSliderSection';
import { RitualFilmSection } from '../components/RitualFilmSection';
import { ResilientImage } from '../components/ResilientImage';
import { VisitMapIllustration } from '../components/VisitMapIllustration';
import { Reveal } from '../components/Reveal';

export function HomePage() {
  const { lang } = useLanguage();
  const copy = HOME_COPY[lang];

  // 3 representative programs for Price Preview
  const featuredPrices = [PROGRAMS[0], PROGRAMS[3], PROGRAMS[4]];

  return (
    <div>
      {/* 1. HERO */}
      <HomeHero />

      {/* 2. PHILOSOPHY */}
      <PhilosophySection />

      {/* 3. NUMBERS (Sample) */}
      <NumbersSection />

      {/* 4. SIGNATURE PROGRAM (Horizontal Slider) */}
      <ProgramSliderSection />

      {/* 5. THE ORÉE WAY (3-Column Editorial Process) */}
      <section
        aria-labelledby="oree-way-heading"
        className="py-24 md:py-32 bg-[#F6F2EC] border-b border-[#D9CFC3]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-14 md:mb-20 space-y-3">
            <p className="text-xs tracking-[0.24em] text-[#5E6B55]">{copy.wayEyebrow}</p>
            <h2
              id="oree-way-heading"
              className="font-serif-ko text-[clamp(1.45rem,3.4vw,2.15rem)] font-light text-[#3B2F2A] leading-snug"
            >
              {copy.wayTitle}
            </h2>
            <p className="font-serif-ko text-sm sm:text-base font-light text-[#6E5F58] leading-relaxed">{copy.waySubtitle}</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#D9CFC3]">
            {copy.ways.map((item, idx) => (
              <Reveal
                key={item.titleEn}
                delay={idx * 0.12}
                className={`py-9 md:py-12 flex flex-col justify-between gap-6 ${
                  idx !== 2 ? 'border-b md:border-b-0 md:border-r border-[#D9CFC3]' : ''
                } ${idx === 0 ? 'md:pr-10' : idx === 1 ? 'md:px-10' : 'md:pl-10'}`}
              >
                <div>
                  <span className="font-display text-sm tracking-[0.22em] text-[#5E6B55] tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="mt-4 font-serif-ko text-3xl sm:text-4xl font-light tracking-[0.06em] text-[#3B2F2A]">
                    {item.titleEn}
                  </h3>
                  <p className="mt-2 font-serif-ko text-[15px] font-normal text-[#5E6B55]">{item.titleKo}</p>
                </div>
                <p className="text-sm sm:text-[15px] text-[#5C4E47] leading-[1.8]">{item.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RITUAL FILM */}
      <RitualFilmSection />

      {/* 7. PRICE PREVIEW */}
      <section
        aria-labelledby="price-preview-heading"
        className="py-24 md:py-32 bg-[#F6F2EC] border-b border-[#D9CFC3]"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs tracking-[0.24em] text-[#5E6B55]">{copy.priceEyebrow}</p>
              <h2
                id="price-preview-heading"
                className="font-serif-ko text-[clamp(1.45rem,3.4vw,2.15rem)] font-light text-[#3B2F2A] leading-snug"
              >
                {copy.priceTitle}
              </h2>
              <p className="font-serif-ko text-sm sm:text-base font-light text-[#6E5F58] leading-relaxed">{copy.priceSubtitle}</p>
            </div>
            <p className="text-xs text-[#6E5F58] shrink-0">{copy.priceVatNote}</p>
          </Reveal>

          <div className="border-t border-[#D9CFC3]">
            {featuredPrices.map((program) => (
              <Link
                key={program.slug}
                to={`/programs/${program.slug}`}
                className="group py-7 sm:py-8 border-b border-[#D9CFC3] flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#EFE9DF]/60 transition-colors px-2 sm:px-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs tracking-[0.16em] text-[#6E5F58] tabular-nums">
                    <span>{program.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{program.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lang === 'KR' ? program.duration : program.durationEn}</span>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-serif-ko text-2xl sm:text-[1.7rem] font-normal tracking-[0.02em] text-[#3B2F2A] group-hover:text-[#5E6B55] transition-colors">
                      {program.titleEn}
                    </h3>
                    <span className="font-serif-ko text-[15px] font-normal text-[#5C4E47]">{program.titleKo}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6">
                  <span className="text-lg sm:text-xl font-normal text-[#3B2F2A] tabular-nums">
                    {program.priceFormatted}
                  </span>
                  <ArrowRight
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="text-[#6E5F58] group-hover:translate-x-1 group-hover:text-[#3B2F2A] transition-transform"
                  />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#6E5F58]">{BRAND.disclaimer.individualDifference}</p>
            <Link
              to="/price"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 border border-[#3B2F2A] text-xs tracking-[0.14em] text-[#3B2F2A] hover:bg-[#3B2F2A] hover:text-[#F6F2EC] transition-colors whitespace-nowrap"
            >
              <span>{copy.priceAllButton}</span>
              <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. JOURNAL + INFINITE KEYWORD MARQUEE */}
      <section
        aria-labelledby="journal-heading"
        className="pt-24 md:pt-32 bg-[#EFE9DF] border-b border-[#D9CFC3]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 md:mb-14">
            <div className="space-y-3">
              <p className="text-xs tracking-[0.24em] text-[#5E6B55]">{copy.journalEyebrow}</p>
              <h2
                id="journal-heading"
                className="font-serif-ko text-[clamp(1.45rem,3.4vw,2.15rem)] font-light text-[#3B2F2A] leading-snug"
              >
                {copy.journalTitle}
              </h2>
            </div>
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 min-h-[44px] text-xs tracking-[0.16em] text-[#3B2F2A] border-b border-[#3B2F2A] pb-1 hover:text-[#5E6B55] hover:border-[#5E6B55] transition-colors self-start sm:self-auto"
            >
              <span>{copy.journalAllButton}</span>
              <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {JOURNAL_ARTICLES.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.1}>
                <article className="group h-full flex flex-col">
                  <Link
                    to={`/journal/${article.slug}`}
                    className="block aspect-[4/3] overflow-hidden border border-[#D9CFC3] bg-[#E8DFD3]"
                  >
                    <ResilientImage
                      src={article.image}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="pt-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs tracking-[0.14em] text-[#6E5F58] tabular-nums mb-2.5">
                        <span>{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.publishedAt}</span>
                      </div>
                      <h3 className="font-serif-ko text-lg sm:text-xl font-normal text-[#3B2F2A] group-hover:text-[#5E6B55] transition-colors">
                        <Link to={`/journal/${article.slug}`}>
                          {lang === 'KR' ? article.title : article.titleEn}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-sm text-[#5C4E47] leading-relaxed">
                        {lang === 'KR' ? article.excerpt : article.excerptEn}
                      </p>
                    </div>
                    <Link
                      to={`/journal/${article.slug}`}
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-xs tracking-[0.14em] text-[#3B2F2A] hover:text-[#5E6B55] transition-colors self-start"
                    >
                      <span>{copy.viewDetail}</span>
                      <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Infinite Horizontal Keyword Marquee (Pauses on Hover) */}
        <div
          aria-label="오레 저널 키워드"
          className="mt-20 md:mt-24 py-6 border-t border-[#D9CFC3] overflow-hidden oree-marquee-wrapper bg-[#F6F2EC]/60"
        >
          <div className="oree-marquee-track">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="flex items-center shrink-0"
              >
                {JOURNAL_MARQUEE_KEYWORDS.map((keyword) => (
                  <span
                    key={`${dupIdx}-${keyword}`}
                    className="inline-flex items-center font-display text-2xl sm:text-3xl md:text-4xl font-light tracking-[0.14em] text-[#3B2F2A]/75 whitespace-nowrap"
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
      </section>

      {/* 9. VISIT */}
      <section aria-labelledby="visit-home-heading" className="py-24 md:py-32 bg-[#F6F2EC]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <p className="text-xs tracking-[0.24em] text-[#5E6B55]">{copy.visitEyebrow}</p>
                <h2
                  id="visit-home-heading"
                  className="font-serif-ko text-[clamp(1.45rem,3.4vw,2.15rem)] font-light text-[#3B2F2A] leading-snug"
                >
                  {copy.visitTitle}
                </h2>
                <p className="font-serif-ko text-sm sm:text-base font-light text-[#5C4E47] leading-relaxed">{copy.visitSubtitle}</p>
              </div>

              <dl className="border-t border-[#D9CFC3] divide-y divide-[#D9CFC3] text-sm">
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-xs tracking-[0.12em] text-[#6E5F58] shrink-0">
                    {copy.visitHoursLabel}
                  </dt>
                  <dd className="text-[#3B2F2A] tabular-nums sm:text-right">
                    {lang === 'KR' ? BRAND.businessInfo.hours : BRAND.businessInfo.hoursEn}
                  </dd>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-xs tracking-[0.12em] text-[#6E5F58] shrink-0">
                    {copy.visitClosedLabel}
                  </dt>
                  <dd className="text-[#3B2F2A] sm:text-right">
                    {lang === 'KR' ? BRAND.businessInfo.closedDays : BRAND.businessInfo.closedDaysEn}
                  </dd>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-xs tracking-[0.12em] text-[#6E5F58] shrink-0">
                    {copy.visitAddressLabel}
                  </dt>
                  <dd className="text-[#3B2F2A] sm:text-right">
                    {lang === 'KR' ? BRAND.businessInfo.address : BRAND.businessInfo.addressEn}
                  </dd>
                </div>
              </dl>

              <div className="pt-2">
                <Link
                  to="/visit#reserve"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 bg-[#3B2F2A] text-[#F6F2EC] text-xs tracking-[0.14em] hover:bg-[#52433D] transition-colors"
                >
                  <span>{copy.visitReserveButton}</span>
                  <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-7">
              <VisitMapIllustration />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
