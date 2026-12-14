import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BRAND, PROGRAMS } from '../content';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

export function ProgramDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const program = PROGRAMS.find((p) => p.slug === slug);

  if (!program) {
    return (
      <div className="pt-32 pb-28 max-w-[900px] mx-auto px-5 sm:px-8 text-center space-y-6">
        <p className="text-xs tracking-[0.24em] text-[#5E6B55]">PROGRAM NOT FOUND</p>
        <h1 className="font-serif-ko text-[clamp(1.75rem,4vw,2.5rem)] font-light text-[#3B2F2A]">
          요청하신 프로그램을 찾을 수 없습니다
        </h1>
        <Link
          to="/programs"
          className="inline-flex items-center gap-2 min-h-[46px] px-7 bg-[#3B2F2A] text-[#F6F2EC] text-xs tracking-[0.14em]"
        >
          <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
          <span>전체 프로그램으로 돌아가기</span>
        </Link>
      </div>
    );
  }

  const otherPrograms = PROGRAMS.filter((p) => p.slug !== program.slug).slice(0, 3);

  return (
    <div className="pt-20 md:pt-24">
      {/* Top Large Editorial Image + Header */}
      <section className="border-b border-[#D9CFC3] bg-[#F6F2EC]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-6 pb-14 md:pb-20">
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 min-h-[44px] text-xs tracking-[0.14em] text-[#6E5F58] hover:text-[#3B2F2A] transition-colors mb-6"
          >
            <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>ALL PROGRAMS</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[440px] overflow-hidden border border-[#D9CFC3] bg-[#E8DFD3]">
              <ResilientImage
                src={program.image}
                alt={program.imageAlt}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-8 py-2">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs tracking-[0.18em] text-[#5E6B55] tabular-nums">
                  <span>PROGRAM {program.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{program.categoryLabel}</span>
                </div>
                <h1 className="font-serif-ko text-[clamp(2rem,4.2vw,3.4rem)] font-light leading-[1.1] tracking-[0.02em] text-[#3B2F2A]">
                  {program.titleEn}
                </h1>
                <p className="font-serif-ko text-lg font-normal text-[#5E6B55]">{program.titleKo}</p>
                <p className="pt-2 font-serif-ko text-sm sm:text-[15.5px] font-light text-[#5C4E47] leading-[1.9]">
                  {program.overview}
                </p>
              </div>

              <div className="space-y-6">
                <dl className="border-t border-b border-[#D9CFC3] divide-y divide-[#D9CFC3] text-sm">
                  <div className="py-3.5 flex justify-between gap-4">
                    <dt className="text-[#6E5F58]">소요 시간</dt>
                    <dd className="text-[#3B2F2A] tabular-nums text-right">{program.duration}</dd>
                  </div>
                  <div className="py-3.5 flex justify-between gap-4">
                    <dt className="text-[#6E5F58]">최종 가격 (Sample)</dt>
                    <dd className="text-[#3B2F2A] font-medium tabular-nums text-right">
                      {program.priceFormatted}{' '}
                      <span className="text-xs font-normal text-[#6E5F58]">(부가세 포함)</span>
                    </dd>
                  </div>
                  <div className="py-3.5 flex justify-between gap-4">
                    <dt className="text-[#6E5F58]">제품 안내</dt>
                    <dd className="text-[#3B2F2A] text-right">전 제품 성분표 공개</dd>
                  </div>
                </dl>

                <Link
                  to={`/visit?program=${program.slug}#reserve`}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[50px] bg-[#3B2F2A] text-[#F6F2EC] text-xs tracking-[0.16em] hover:bg-[#52433D] transition-colors"
                >
                  <span>이 프로그램 예약 문의하기</span>
                  <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Situations & Management Timeline */}
      <section className="py-16 md:py-24 bg-[#EFE9DF] border-b border-[#D9CFC3]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-16 md:space-y-20">
          {/* Recommended For */}
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs tracking-[0.22em] text-[#5E6B55]">RECOMMENDED FOR</p>
              <h2 className="font-serif-ko text-xl sm:text-2xl font-light text-[#3B2F2A]">이런 분께 추천합니다</h2>
            </div>
            <ul className="lg:col-span-8 border-t border-[#D9CFC3] divide-y divide-[#D9CFC3]">
              {program.recommendedFor.map((text, idx) => (
                <li
                  key={text}
                  className="py-4 sm:py-5 flex items-baseline gap-4 text-sm sm:text-[15px] text-[#3B2F2A] leading-relaxed"
                >
                  <span className="font-display text-sm text-[#5E6B55] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Step-by-Step Management Timeline */}
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs tracking-[0.22em] text-[#5E6B55]">CARE SEQUENCE</p>
              <h2 className="font-serif-ko text-xl sm:text-2xl font-light text-[#3B2F2A]">관리 순서</h2>
              <p className="text-xs text-[#6E5F58] leading-relaxed pt-1">{program.productNote}</p>
            </div>
            <ol className="lg:col-span-8 space-y-0 border-t border-[#D9CFC3]">
              {program.timeline.map((step) => (
                <li
                  key={step.step}
                  className="py-5 sm:py-6 border-b border-[#D9CFC3] grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 font-display text-base tracking-[0.16em] text-[#5E6B55] tabular-nums">
                    STEP {step.step}
                  </span>
                  <div className="sm:col-span-10 space-y-1.5">
                    <h3 className="font-serif-ko text-base font-normal text-[#3B2F2A]">{step.title}</h3>
                    <p className="text-sm text-[#5C4E47] leading-relaxed">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Pre-care & Post-care + Fixed Notice */}
      <section className="py-16 md:py-24 bg-[#F6F2EC] border-b border-[#D9CFC3]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal className="p-7 sm:p-8 border border-[#D9CFC3] bg-[#F6F2EC] space-y-4">
              <p className="text-xs tracking-[0.2em] text-[#5E6B55]">BEFORE VISIT</p>
              <h2 className="font-serif-ko text-lg font-normal text-[#3B2F2A]">관리 전 확인사항</h2>
              <ul className="space-y-3 text-sm text-[#5C4E47] leading-relaxed">
                {program.preCare.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-[#5E6B55] shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="p-7 sm:p-8 border border-[#D9CFC3] bg-[#F6F2EC] space-y-4">
              <p className="text-xs tracking-[0.2em] text-[#5E6B55]">AFTER CARE</p>
              <h2 className="font-serif-ko text-lg font-normal text-[#3B2F2A]">관리 후 안내</h2>
              <ul className="space-y-3 text-sm text-[#5C4E47] leading-relaxed">
                {program.postCare.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-[#5E6B55] shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Mandatory Fixed Individual Difference Notice */}
          <div className="p-6 sm:p-7 border border-[#D9CFC3] bg-[#EFE9DF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#3B2F2A] font-medium">
              안내: {BRAND.disclaimer.individualDifference}
            </p>
            <span className="text-xs text-[#6E5F58]">
              피부미용업 일상 관리 안내 · 부가세 포함 최종 가격 (Sample)
            </span>
          </div>
        </div>
      </section>

      {/* Bottom: 3 Other Programs + Reserve CTA */}
      <section className="py-20 md:py-24 bg-[#F6F2EC]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.22em] text-[#5E6B55] mb-2">OTHER PROGRAMS</p>
              <h2 className="font-serif-ko text-2xl font-light text-[#3B2F2A]">다른 프로그램 살펴보기</h2>
            </div>
            <Link
              to={`/visit?program=${program.slug}#reserve`}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 bg-[#3B2F2A] text-[#F6F2EC] text-xs tracking-[0.14em] hover:bg-[#52433D] transition-colors self-start sm:self-auto"
            >
              <span>예약 문의</span>
              <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {otherPrograms.map((other) => (
              <Link
                key={other.slug}
                to={`/programs/${other.slug}`}
                className="group border border-[#D9CFC3] bg-[#F6F2EC] flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E8DFD3]">
                  <ResilientImage
                    src={other.image}
                    alt={other.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#6E5F58] tabular-nums">
                    <span>{other.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{other.duration}</span>
                  </div>
                  <h3 className="font-serif-ko text-2xl font-normal tracking-[0.02em] text-[#3B2F2A] group-hover:text-[#5E6B55] transition-colors">
                    {other.titleEn}
                  </h3>
                  <p className="font-serif-ko text-sm font-normal text-[#5C4E47]">{other.titleKo}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
