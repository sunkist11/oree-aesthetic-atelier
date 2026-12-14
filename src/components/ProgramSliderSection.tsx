import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { HOME_COPY, PROGRAMS } from '../content';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

export function ProgramSliderSection() {
  const { lang } = useLanguage();
  const copy = HOME_COPY[lang];
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Desktop mouse drag support
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('[data-program-card]');
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 24;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.max(0, Math.min(PROGRAMS.length - 1, idx)));
  };

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('[data-program-card]');
    const step = firstCard ? firstCard.offsetWidth + 24 : 340;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    startXRef.current = e.pageX - el.offsetLeft;
    startScrollLeftRef.current = el.scrollLeft;
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.15;
    scrollRef.current.scrollLeft = startScrollLeftRef.current - walk;
  };

  const endDrag = () => {
    isDraggingRef.current = false;
  };

  const formattedCurrent = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(PROGRAMS.length).padStart(2, '0');

  return (
    <section
      aria-labelledby="signature-program-heading"
      className="py-24 md:py-32 bg-[#F6F2EC] border-b border-[#D9CFC3]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
          <div className="space-y-3">
            <p className="text-xs tracking-[0.24em] text-[#5E6B55]">{copy.programsEyebrow}</p>
            <h2
              id="signature-program-heading"
              className="font-serif-ko text-[clamp(1.45rem,3.4vw,2.15rem)] font-light text-[#3B2F2A] leading-snug"
            >
              {copy.programsTitle}
            </h2>
            <p className="text-sm text-[#6E5F58]">{copy.programsSubtitle}</p>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-5">
            <div
              aria-live="polite"
              className="font-display text-lg sm:text-xl tracking-[0.14em] text-[#3B2F2A] tabular-nums"
            >
              <span>{formattedCurrent}</span>
              <span className="mx-2 text-[#A3AE9A]">—</span>
              <span className="text-[#6E5F58]">{formattedTotal}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="이전 프로그램 카드"
                className="min-w-[44px] min-h-[44px] border border-[#D9CFC3] flex items-center justify-center text-[#3B2F2A] hover:bg-[#E8DFD3] transition-colors cursor-pointer"
              >
                <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="다음 프로그램 카드"
                className="min-w-[44px] min-h-[44px] border border-[#D9CFC3] flex items-center justify-center text-[#3B2F2A] hover:bg-[#E8DFD3] transition-colors cursor-pointer"
              >
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Draggable / Swipeable Horizontal Track */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 cursor-grab active:cursor-grabbing select-none"
        >
          {PROGRAMS.map((program) => (
            <article
              key={program.slug}
              data-program-card
              className="snap-start shrink-0 w-[82vw] sm:w-[340px] md:w-[380px] border border-[#D9CFC3] bg-[#F6F2EC] flex flex-col group"
            >
              <Link
                to={`/programs/${program.slug}`}
                draggable={false}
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
                  <div className="flex items-center gap-2 text-xs tracking-[0.16em] text-[#6E5F58] tabular-nums mb-3">
                    <span>{program.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{program.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lang === 'KR' ? program.duration : program.durationEn}</span>
                  </div>

                  <h3 className="font-serif-ko text-2xl sm:text-[1.65rem] font-normal tracking-[0.04em] text-[#3B2F2A] leading-snug">
                    {program.titleEn}
                  </h3>
                  <p className="mt-1 font-serif-ko text-[15px] font-normal text-[#5E6B55]">{program.titleKo}</p>

                  <p className="mt-3.5 text-sm text-[#5C4E47] leading-relaxed">
                    {lang === 'KR' ? program.shortDesc : program.shortDescEn}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#D9CFC3]/80 flex items-center justify-between">
                  <span className="text-sm text-[#3B2F2A] tabular-nums">
                    {program.priceFormatted}
                  </span>
                  <Link
                    to={`/programs/${program.slug}`}
                    draggable={false}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-xs tracking-[0.12em] text-[#3B2F2A] hover:text-[#5E6B55] transition-colors"
                  >
                    <span>{copy.viewDetail}</span>
                    <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 min-h-[44px] text-xs tracking-[0.16em] text-[#3B2F2A] border-b border-[#3B2F2A] pb-1 hover:text-[#5E6B55] hover:border-[#5E6B55] transition-colors"
          >
            <span>{copy.viewAllPrograms}</span>
            <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
