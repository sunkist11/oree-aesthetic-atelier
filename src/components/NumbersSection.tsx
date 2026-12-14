import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { HOME_COPY } from '../content';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './Reveal';

interface CountUpValueProps {
  target: number;
  suffix: string;
  active: boolean;
  reduced: boolean;
}

function CountUpValue({ target, suffix, active, reduced }: CountUpValueProps) {
  const [display, setDisplay] = useState(reduced ? target : 0);

  useEffect(() => {
    if (reduced) {
      setDisplay(target);
      return;
    }
    if (!active) return;

    const duration = 1100;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, reduced, target]);

  return (
    <span className="font-display font-light text-[clamp(2.6rem,4.6vw,4.1rem)] leading-none text-[#3B2F2A] tabular-nums">
      {display}
      <span className="text-[clamp(1.1rem,1.8vw,1.5rem)] ml-1 text-[#5E6B55] font-sans font-normal">
        {suffix}
      </span>
    </span>
  );
}

export function NumbersSection() {
  const { lang } = useLanguage();
  const copy = HOME_COPY[lang];
  const prefersReduced = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });

  return (
    <section
      aria-labelledby="numbers-heading"
      className="py-20 md:py-28 bg-[#EFE9DF] border-b border-[#D9CFC3]"
    >
      <div ref={sectionRef} className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 md:mb-16">
          <div>
            <p className="text-xs tracking-[0.22em] text-[#5E6B55] mb-3">
              {copy.numbersEyebrow}
            </p>
            <h2
              id="numbers-heading"
              className="font-serif-ko text-[clamp(1.35rem,3vw,1.9rem)] font-light text-[#3B2F2A] leading-snug"
            >
              {copy.numbersTitle}
            </h2>
          </div>
          <p className="text-xs text-[#6E5F58] shrink-0">{copy.numbersCaption}</p>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-[#D9CFC3]">
          {copy.numbers.map((item) => (
            <div
              key={item.label}
              className="p-6 sm:p-8 md:p-10 border-r border-b border-[#D9CFC3] bg-[#F6F2EC]/55 flex flex-col justify-between gap-6"
            >
              <div>
                <CountUpValue
                  target={item.value}
                  suffix={item.suffix}
                  active={inView}
                  reduced={prefersReduced}
                />
              </div>
              <div className="space-y-1.5">
                <p className="text-sm sm:text-base font-medium text-[#3B2F2A]">{item.label}</p>
                <p className="text-xs sm:text-[13px] text-[#6E5F58] leading-relaxed">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
