import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PRIVACY_COPY } from '../content';

export function PrivacyPage() {
  return (
    <div className="pt-24 md:pt-32 pb-24 md:pb-32">
      <div className="max-w-[820px] mx-auto px-5 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 min-h-[44px] text-xs tracking-[0.14em] text-[#6E5F58] hover:text-[#3B2F2A] transition-colors mb-8"
        >
          <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
          <span>HOME</span>
        </Link>

        <header className="pb-10 border-b border-[#D9CFC3] space-y-3">
          <p className="text-xs tracking-[0.24em] text-[#5E6B55]">{PRIVACY_COPY.eyebrow}</p>
          <h1 className="font-serif-ko text-[clamp(1.75rem,4vw,2.7rem)] font-light text-[#3B2F2A]">
            {PRIVACY_COPY.title}
          </h1>
          <p className="text-xs text-[#6E5F58]">{PRIVACY_COPY.updatedAt}</p>
        </header>

        <p className="py-8 text-sm sm:text-[15px] text-[#5C4E47] leading-[1.9] border-b border-[#D9CFC3]">
          {PRIVACY_COPY.intro}
        </p>

        <div className="divide-y divide-[#D9CFC3]">
          {PRIVACY_COPY.sections.map((section) => (
            <section key={section.heading} className="py-8 space-y-3">
              <h2 className="font-serif-ko text-base sm:text-lg font-normal text-[#3B2F2A]">
                {section.heading}
              </h2>
              <p className="text-sm sm:text-[15px] text-[#5C4E47] leading-[1.9]">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
