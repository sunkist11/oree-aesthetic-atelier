import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { HOME_COPY } from '../content';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './Reveal';

interface ScrollLineProps {
  text: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduced: boolean;
}

function ScrollRevealLine({ text, index, total, progress, reduced }: ScrollLineProps) {
  const start = (index / total) * 0.62;
  const end = start + 0.32;
  const opacity = useTransform(progress, [start, end], [0.24, 1]);

  if (reduced) {
    return (
      <p className="font-serif-ko text-lg sm:text-2xl md:text-[1.75rem] font-light leading-[1.85] text-[#3B2F2A]">
        {text}
      </p>
    );
  }

  return (
    <motion.p
      style={{ opacity }}
      className="font-serif-ko text-lg sm:text-2xl md:text-[1.75rem] font-light leading-[1.85] text-[#3B2F2A] will-change-[opacity]"
    >
      {text}
    </motion.p>
  );
}

export function PhilosophySection() {
  const { lang } = useLanguage();
  const copy = HOME_COPY[lang];
  const prefersReduced = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.78', 'end 0.52'],
  });

  return (
    <section
      ref={containerRef}
      aria-labelledby="philosophy-heading"
      className="py-24 md:py-36 bg-[#F6F2EC] border-b border-[#D9CFC3]"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <Reveal>
          <p className="text-xs tracking-[0.24em] text-[#5E6B55] mb-5">
            {copy.philosophyEyebrow}
          </p>
          <h2
            id="philosophy-heading"
            className="font-display font-light text-[clamp(2.1rem,5.2vw,4.35rem)] leading-[1.1] tracking-[0.04em] text-[#3B2F2A] max-w-4xl"
          >
            {copy.philosophyTitle}
          </h2>
        </Reveal>

        <div className="mt-12 md:mt-16 pt-10 md:pt-14 border-t border-[#D9CFC3] max-w-3xl space-y-3 md:space-y-4">
          {copy.philosophyLines.map((line, index) => (
            <ScrollRevealLine
              key={line}
              text={line}
              index={index}
              total={copy.philosophyLines.length}
              progress={scrollYProgress}
              reduced={prefersReduced}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
