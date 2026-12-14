import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ABOUT_COPY, BRAND } from '../content';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

export function AboutPage() {
  return (
    <div className="pt-24 md:pt-32">
      {/* Brand Story Header */}
      <section className="py-14 md:py-24 border-b border-[#D9CFC3]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <Reveal className="max-w-3xl space-y-5">
            <p className="text-xs tracking-[0.24em] text-[#5E6B55]">{ABOUT_COPY.eyebrow}</p>
            <h1 className="font-serif-ko text-[clamp(1.85rem,4.8vw,3.6rem)] font-light leading-[1.2] text-[#3B2F2A]">
              orée — {ABOUT_COPY.title}
            </h1>
            <p className="font-serif-ko text-base sm:text-lg font-light text-[#5C4E47] leading-[1.9] pt-2">
              {ABOUT_COPY.intro}
            </p>
          </Reveal>

          <Reveal delay={0.12} className="mt-12 pt-10 border-t border-[#D9CFC3] grid grid-cols-1 md:grid-cols-2 gap-8 text-sm sm:text-[15px] text-[#5C4E47] leading-[1.9]">
            {ABOUT_COPY.storyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Space Gallery (3 Images) */}
      <section aria-labelledby="space-heading" className="py-20 md:py-28 bg-[#EFE9DF] border-b border-[#D9CFC3]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <Reveal className="mb-12 space-y-3">
            <p className="text-xs tracking-[0.24em] text-[#5E6B55]">{ABOUT_COPY.spacesEyebrow}</p>
            <h2 id="space-heading" className="font-serif-ko text-[clamp(1.45rem,3.2vw,2rem)] font-light text-[#3B2F2A]">
              {ABOUT_COPY.spacesTitle}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ABOUT_COPY.spaces.map((space, idx) => (
              <Reveal key={space.title} delay={idx * 0.1}>
                <article className="space-y-4">
                  <div className="aspect-[4/3] overflow-hidden border border-[#D9CFC3] bg-[#E8DFD3]">
                    <ResilientImage src={space.image} alt={space.imageAlt} />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs tracking-[0.14em] text-[#6E5F58]">{space.subtitle}</p>
                    <h3 className="font-serif-ko text-lg font-normal text-[#3B2F2A]">{space.title}</h3>
                    <p className="text-sm text-[#5C4E47] leading-relaxed">{space.desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Esthetician Profiles (2 Cards, No Face Close-ups) */}
      <section aria-labelledby="therapists-heading" className="py-20 md:py-28 bg-[#F6F2EC] border-b border-[#D9CFC3]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <Reveal className="mb-12 space-y-2.5">
            <p className="text-xs tracking-[0.24em] text-[#5E6B55]">{ABOUT_COPY.therapistsEyebrow}</p>
            <h2 id="therapists-heading" className="font-serif-ko text-[clamp(1.45rem,3.2vw,2rem)] font-light text-[#3B2F2A]">
              {ABOUT_COPY.therapistsTitle}
            </h2>
            <p className="text-xs text-[#6E5F58]">{ABOUT_COPY.therapistsSubtitle}</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {ABOUT_COPY.therapists.map((person, idx) => (
              <Reveal key={person.name} delay={idx * 0.1}>
                <article className="border border-[#D9CFC3] bg-[#F6F2EC] overflow-hidden flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden bg-[#E8DFD3]">
                    <ResilientImage src={person.image} alt={person.imageAlt} />
                  </div>
                  <div className="p-6 sm:p-8 space-y-3">
                    <p className="text-xs tracking-[0.12em] text-[#5E6B55]">{person.credential}</p>
                    <h3 className="font-serif-ko text-xl font-normal text-[#3B2F2A]">{person.name}</h3>
                    <p className="text-xs text-[#6E5F58]">{person.role}</p>
                    <p className="pt-2 text-sm text-[#5C4E47] leading-[1.85]">{person.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Mandatory Trust & License Display Notice Box */}
          <Reveal className="mt-14 md:mt-16 p-7 sm:p-10 border border-[#D9CFC3] bg-[#EFE9DF]">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs tracking-[0.2em] text-[#5E6B55]">TRUST & TRANSPARENCY · SAMPLE</p>
              <h3 className="font-serif-ko text-lg sm:text-xl font-normal text-[#3B2F2A]">
                {ABOUT_COPY.trustNoticeTitle}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#5C4E47] leading-[1.85]">
                {ABOUT_COPY.trustNoticeBody}
              </p>
            </div>

            <dl className="mt-8 pt-6 border-t border-[#D9CFC3] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs sm:text-[13px]">
              {ABOUT_COPY.trustItems.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="text-[#6E5F58] tracking-[0.1em]">{item.label}</dt>
                  <dd className="text-[#3B2F2A] font-medium leading-relaxed">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 pt-6 border-t border-[#D9CFC3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#6E5F58]">{BRAND.disclaimer.businessNotice}</p>
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 min-h-[44px] text-xs tracking-[0.14em] text-[#3B2F2A] hover:text-[#5E6B55] whitespace-nowrap shrink-0"
              >
                <span>프로그램 살펴보기</span>
                <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
