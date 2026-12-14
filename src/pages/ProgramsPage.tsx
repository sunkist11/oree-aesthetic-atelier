import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND, PROGRAMS, type ProgramCategory } from '../content';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

type FilterValue = 'ALL' | ProgramCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'ALL', label: 'ALL (6)' },
  { value: 'FACE', label: 'FACE' },
  { value: 'BODY', label: 'BODY' },
  { value: 'WAXING', label: 'WAXING' },
];

export function ProgramsPage() {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>('ALL');

  const visiblePrograms =
    selectedCategory === 'ALL'
      ? PROGRAMS
      : PROGRAMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="pt-24 md:pt-32 pb-24 md:pb-32">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Page Heading */}
        <Reveal className="pb-10 md:pb-14 border-b border-[#D9CFC3] flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs tracking-[0.24em] text-[#5E6B55]">SIGNATURE PROGRAM</p>
            <h1 className="font-serif-ko text-[clamp(2rem,5vw,3.9rem)] font-light leading-[1.12] tracking-[0.02em] text-[#3B2F2A]">
              Six Hand-Led Rituals
            </h1>
            <p className="font-serif-ko text-sm sm:text-base font-light text-[#5C4E47] leading-relaxed">
              전 제품 성분표를 공개하고, 오직 손으로 하는 매뉴얼 케어와 충분한 사전 상담을 중심으로 구성한 여섯 가지 프로그램입니다.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="group"
            aria-label="프로그램 카테고리 필터"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((filter) => {
              const active = selectedCategory === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setSelectedCategory(filter.value)}
                  aria-pressed={active}
                  className={`min-h-[44px] px-5 text-xs tracking-[0.16em] whitespace-nowrap cursor-pointer transition-colors border ${
                    active
                      ? 'bg-[#3B2F2A] text-[#F6F2EC] border-[#3B2F2A]'
                      : 'bg-transparent text-[#3B2F2A] border-[#D9CFC3] hover:bg-[#E8DFD3]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Programs Grid */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visiblePrograms.map((program, idx) => (
            <Reveal key={program.slug} delay={idx * 0.06}>
              <article className="h-full border border-[#D9CFC3] bg-[#F6F2EC] flex flex-col group">
                <Link
                  to={`/programs/${program.slug}`}
                  className="block aspect-[4/3] overflow-hidden bg-[#E8DFD3]"
                >
                  <ResilientImage
                    src={program.image}
                    alt={program.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs tracking-[0.14em] text-[#6E5F58] tabular-nums mb-3">
                      <span>{program.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{program.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{program.duration}</span>
                    </div>
                    <h2 className="font-serif-ko text-2xl sm:text-[1.7rem] font-normal tracking-[0.02em] text-[#3B2F2A]">
                      <Link
                        to={`/programs/${program.slug}`}
                        className="group-hover:text-[#5E6B55] transition-colors"
                      >
                        {program.titleEn}
                      </Link>
                    </h2>
                    <p className="mt-1 font-serif-ko text-[15px] font-normal text-[#5E6B55]">{program.titleKo}</p>
                    <p className="mt-3 text-sm text-[#5C4E47] leading-relaxed">
                      {program.shortDesc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#D9CFC3]/80 flex items-center justify-between">
                    <span className="text-sm font-medium text-[#3B2F2A] tabular-nums">
                      {program.priceFormatted}{' '}
                      <span className="text-[11px] font-normal text-[#6E5F58]">(부가세 포함)</span>
                    </span>
                    <Link
                      to={`/programs/${program.slug}`}
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-xs tracking-[0.12em] text-[#3B2F2A] hover:text-[#5E6B55] transition-colors"
                    >
                      <span>자세히 보기</span>
                      <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-12 text-xs text-[#6E5F58]">
          ※ {BRAND.disclaimer.individualDifference} 모든 금액은 부가세 포함 최종지급요금(Sample)입니다.
        </p>
      </div>
    </div>
  );
}
