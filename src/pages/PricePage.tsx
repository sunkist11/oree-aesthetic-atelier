import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND, PRICE_LIST, PRICE_PAGE_COPY } from '../content';
import { Reveal } from '../components/Reveal';

export function PricePage() {
  return (
    <div className="pt-24 md:pt-32 pb-24 md:pb-32">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <Reveal className="pb-12 border-b border-[#D9CFC3] space-y-4">
          <p className="text-xs tracking-[0.24em] text-[#5E6B55]">{PRICE_PAGE_COPY.eyebrow}</p>
          <h1 className="font-serif-ko text-[clamp(1.9rem,4.8vw,3.6rem)] font-light leading-[1.18] text-[#3B2F2A]">
            {PRICE_PAGE_COPY.title}
          </h1>
          <p className="font-serif-ko text-sm sm:text-base font-light text-[#5C4E47] leading-relaxed max-w-2xl">
            {PRICE_PAGE_COPY.subtitle}
          </p>
          <p className="pt-2 text-sm font-medium text-[#3B2F2A]">
            {PRICE_PAGE_COPY.sameAsStoreNotice}
          </p>
        </Reveal>

        {/* Full Price Table */}
        <section aria-labelledby="single-price-heading" className="py-14 md:py-18 border-b border-[#D9CFC3]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <h2 id="single-price-heading" className="font-serif-ko text-xl sm:text-2xl font-light text-[#3B2F2A]">
              1회 이용 최종지급요금 (Sample)
            </h2>
            <p className="text-xs text-[#6E5F58]">{PRICE_PAGE_COPY.vatNotice}</p>
          </div>

          <div className="border-t border-[#D9CFC3]">
            {PRICE_LIST.map((row) => (
              <div
                key={row.slug}
                className="py-6 border-b border-[#D9CFC3] grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center"
              >
                <div className="md:col-span-2 text-xs tracking-[0.16em] text-[#5E6B55]">
                  {row.categoryLabel}
                </div>
                <div className="md:col-span-4 space-y-0.5">
                  <Link
                    to={`/programs/${row.slug}`}
                    className="font-serif-ko text-xl sm:text-2xl font-normal tracking-[0.02em] text-[#3B2F2A] hover:text-[#5E6B55] transition-colors block"
                  >
                    {row.titleEn}
                  </Link>
                  <p className="font-serif-ko text-sm font-normal text-[#5C4E47]">{row.titleKo}</p>
                </div>
                <div className="md:col-span-3 text-xs sm:text-sm text-[#6E5F58] tabular-nums">
                  {row.duration}
                </div>
                <div className="md:col-span-3 md:text-right flex md:flex-col items-baseline justify-between md:items-end gap-1">
                  <span className="text-lg font-medium text-[#3B2F2A] tabular-nums">
                    {row.price}
                  </span>
                  <span className="text-[11px] text-[#6E5F58]">{row.note}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Membership & Cancellation Settlement Rules */}
        <section aria-labelledby="membership-heading" className="py-16 md:py-20">
          <Reveal className="space-y-3 mb-10 max-w-2xl">
            <p className="text-xs tracking-[0.24em] text-[#5E6B55]">
              {PRICE_PAGE_COPY.membershipEyebrow}
            </p>
            <h2 id="membership-heading" className="font-serif-ko text-[clamp(1.45rem,3.2vw,2rem)] font-light text-[#3B2F2A]">
              {PRICE_PAGE_COPY.membershipTitle}
            </h2>
            <p className="font-serif-ko text-sm sm:text-base font-light text-[#5C4E47] leading-relaxed">
              {PRICE_PAGE_COPY.membershipSubtitle}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {PRICE_PAGE_COPY.memberships.map((tier) => (
              <Reveal
                key={tier.name}
                className="p-7 sm:p-8 border border-[#D9CFC3] bg-[#EFE9DF] flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs tracking-[0.14em] text-[#5E6B55]">
                    <span>{tier.sessions}</span>
                    <span>유효기간: {tier.validity}</span>
                  </div>
                  <h3 className="font-serif-ko text-xl font-normal text-[#3B2F2A]">{tier.name}</h3>
                  <p className="text-sm text-[#5C4E47] leading-relaxed">{tier.description}</p>
                </div>
                <div className="pt-5 border-t border-[#D9CFC3] space-y-1">
                  <p className="font-sans text-2xl sm:text-[1.7rem] font-normal text-[#3B2F2A] tabular-nums">
                    {tier.totalPrice}
                  </p>
                  <p className="text-xs text-[#6E5F58] tabular-nums">{tier.perSessionNote}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Transparent Refund & Settlement Standard */}
          <Reveal className="p-7 sm:p-10 border border-[#D9CFC3] bg-[#F6F2EC] space-y-5">
            <p className="text-xs tracking-[0.2em] text-[#5E6B55]">SETTLEMENT STANDARD · SAMPLE</p>
            <h3 className="font-serif-ko text-lg sm:text-xl font-normal text-[#3B2F2A]">
              {PRICE_PAGE_COPY.refundTitle}
            </h3>
            <ul className="space-y-3 text-sm text-[#5C4E47] leading-relaxed">
              {PRICE_PAGE_COPY.refundRules.map((rule) => (
                <li key={rule} className="flex gap-3">
                  <span className="text-[#5E6B55] shrink-0">—</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>

            <div className="pt-6 border-t border-[#D9CFC3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#6E5F58]">
                {PRICE_PAGE_COPY.sameAsStoreNotice} · {BRAND.disclaimer.individualDifference}
              </p>
              <Link
                to="/visit#reserve"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 bg-[#3B2F2A] text-[#F6F2EC] text-xs tracking-[0.14em] hover:bg-[#52433D] transition-colors whitespace-nowrap"
              >
                <span>예약 및 상담 문의</span>
                <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
