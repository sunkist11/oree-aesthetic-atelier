import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { BRAND, PROGRAMS, VISIT_COPY } from '../content';
import { VisitMapIllustration } from '../components/VisitMapIllustration';
import { Reveal } from '../components/Reveal';

export function VisitPage() {
  const [searchParams] = useSearchParams();
  const initialProgram = searchParams.get('program') ?? '';

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Reservation Demo Form State (Strictly NO free-text skin concern field)
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [selectedProgram, setSelectedProgram] = useState(initialProgram);
  const [consent, setConsent] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    if (initialProgram && PROGRAMS.some((p) => p.slug === initialProgram)) {
      setSelectedProgram(initialProgram);
    }
  }, [initialProgram]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) {
      setErrorMessage('성함을 입력해 주세요.');
      return;
    }
    const phoneDigits = phone.replace(/[^0-9]/g, '');
    if (phoneDigits.length < 9) {
      setErrorMessage('연락 가능한 전화번호를 정확히 입력해 주세요.');
      return;
    }
    if (!preferredDate) {
      setErrorMessage('희망 날짜를 선택해 주세요.');
      return;
    }
    if (!preferredTime) {
      setErrorMessage('희망 시간대를 선택해 주세요.');
      return;
    }
    if (!consent) {
      setErrorMessage('개인정보 수집 및 이용 동의에 체크해 주세요.');
      return;
    }

    setErrorMessage(null);
    setToastVisible(true);
    setName('');
    setPhone('');
    setPreferredDate('');
    setPreferredTime('');
    setConsent(false);

    window.setTimeout(() => {
      setToastVisible(false);
    }, 4500);
  };

  return (
    <div className="pt-24 md:pt-32 pb-24 md:pb-32">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <Reveal className="pb-12 border-b border-[#D9CFC3] max-w-2xl space-y-4">
          <p className="text-xs tracking-[0.24em] text-[#5E6B55]">{VISIT_COPY.eyebrow}</p>
          <h1 className="font-serif-ko text-[clamp(1.9rem,4.8vw,3.6rem)] font-light leading-[1.18] text-[#3B2F2A]">
            {VISIT_COPY.title}
          </h1>
          <p className="font-serif-ko text-sm sm:text-base font-light text-[#5C4E47] leading-relaxed">
            {VISIT_COPY.subtitle}
          </p>
        </Reveal>

        {/* Location Info + Illustrated Map */}
        <section
          aria-labelledby="location-info-heading"
          className="py-14 md:py-20 border-b border-[#D9CFC3] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          <div className="lg:col-span-5 space-y-6">
            <h2 id="location-info-heading" className="font-serif-ko text-xl sm:text-2xl font-light text-[#3B2F2A]">
              아틀리에 이용 안내 (Sample)
            </h2>

            <dl className="border-t border-[#D9CFC3] divide-y divide-[#D9CFC3] text-sm">
              <div className="py-4 space-y-1">
                <dt className="text-xs tracking-[0.14em] text-[#6E5F58]">영업시간</dt>
                <dd className="text-[#3B2F2A] tabular-nums">{BRAND.businessInfo.hours}</dd>
              </div>
              <div className="py-4 space-y-1">
                <dt className="text-xs tracking-[0.14em] text-[#6E5F58]">휴무일</dt>
                <dd className="text-[#3B2F2A]">{BRAND.businessInfo.closedDays}</dd>
              </div>
              <div className="py-4 space-y-1">
                <dt className="text-xs tracking-[0.14em] text-[#6E5F58]">주소 (Sample)</dt>
                <dd className="text-[#3B2F2A]">{BRAND.businessInfo.address}</dd>
              </div>
              <div className="py-4 space-y-1">
                <dt className="text-xs tracking-[0.14em] text-[#6E5F58]">주차 안내</dt>
                <dd className="text-[#3B2F2A] leading-relaxed">{BRAND.businessInfo.parking}</dd>
              </div>
              <div className="py-4 space-y-1">
                <dt className="text-xs tracking-[0.14em] text-[#6E5F58]">대중교통</dt>
                <dd className="text-[#3B2F2A] leading-relaxed">{BRAND.businessInfo.transit}</dd>
              </div>
              <div className="py-4 space-y-1">
                <dt className="text-xs tracking-[0.14em] text-[#6E5F58]">전화 문의 (Sample)</dt>
                <dd className="text-[#3B2F2A] tabular-nums">
                  <a href={`tel:${BRAND.businessInfo.phone}`} className="hover:underline">
                    {BRAND.businessInfo.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <VisitMapIllustration />
            <p className="text-xs text-[#6E5F58]">{VISIT_COPY.mapCaption}</p>
          </div>
        </section>

        {/* FAQ Accordion (6 Items) */}
        <section
          aria-labelledby="faq-heading"
          className="py-16 md:py-24 border-b border-[#D9CFC3] grid grid-cols-1 lg:grid-cols-12 gap-10"
        >
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs tracking-[0.24em] text-[#5E6B55]">{VISIT_COPY.faqEyebrow}</p>
            <h2 id="faq-heading" className="font-serif-ko text-[clamp(1.45rem,3.2vw,2rem)] font-light text-[#3B2F2A]">
              {VISIT_COPY.faqTitle}
            </h2>
            <p className="text-sm text-[#6E5F58] leading-relaxed">
              방문 전 자주 물어보시는 내용을 정리했습니다.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#D9CFC3]">
            {VISIT_COPY.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="border-b border-[#D9CFC3]">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    className="w-full py-5 sm:py-6 min-h-[56px] flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-sm sm:text-base font-medium text-[#3B2F2A] group-hover:text-[#5E6B55] transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={18}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className={`shrink-0 text-[#6E5F58] transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#3B2F2A]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-panel-${idx}`}
                      className="pb-6 pr-6 text-sm text-[#5C4E47] leading-[1.85]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Reservation Inquiry Form (Demo Only — No free-text skin concern input) */}
        <section
          id="reserve"
          aria-labelledby="reserve-form-heading"
          className="pt-16 md:pt-24 scroll-mt-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs tracking-[0.24em] text-[#5E6B55]">{VISIT_COPY.formEyebrow}</p>
              <h2
                id="reserve-form-heading"
                className="font-serif-ko text-[clamp(1.45rem,3.2vw,2rem)] font-light text-[#3B2F2A]"
              >
                {VISIT_COPY.formTitle}
              </h2>
              <p className="text-sm text-[#5C4E47] leading-relaxed">{VISIT_COPY.formSubtitle}</p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-8 p-6 sm:p-10 border border-[#D9CFC3] bg-[#EFE9DF] space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="reserve-name" className="block text-xs tracking-[0.08em] text-[#3B2F2A]">
                    이름 <span className="text-[#5E6B55]">*</span>
                  </label>
                  <input
                    id="reserve-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="홍길동"
                    autoComplete="name"
                    className="w-full min-h-[46px] px-4 bg-[#F6F2EC] border border-[#D9CFC3] text-sm text-[#3B2F2A] placeholder:text-[#6E5F58]/60"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="reserve-phone" className="block text-xs tracking-[0.08em] text-[#3B2F2A]">
                    연락처 <span className="text-[#5E6B55]">*</span>
                  </label>
                  <input
                    id="reserve-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="010-0000-0000"
                    autoComplete="tel"
                    className="w-full min-h-[46px] px-4 bg-[#F6F2EC] border border-[#D9CFC3] text-sm text-[#3B2F2A] placeholder:text-[#6E5F58]/60 tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="reserve-date" className="block text-xs tracking-[0.08em] text-[#3B2F2A]">
                    희망 날짜 <span className="text-[#5E6B55]">*</span>
                  </label>
                  <input
                    id="reserve-date"
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full min-h-[46px] px-4 bg-[#F6F2EC] border border-[#D9CFC3] text-sm text-[#3B2F2A] tabular-nums"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="reserve-time" className="block text-xs tracking-[0.08em] text-[#3B2F2A]">
                    희망 시간대 <span className="text-[#5E6B55]">*</span>
                  </label>
                  <select
                    id="reserve-time"
                    required
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full min-h-[46px] px-4 bg-[#F6F2EC] border border-[#D9CFC3] text-sm text-[#3B2F2A]"
                  >
                    <option value="">시간대를 선택해 주세요</option>
                    {VISIT_COPY.timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="reserve-program" className="block text-xs tracking-[0.08em] text-[#3B2F2A]">
                  관심 프로그램 <span className="text-[#6E5F58]">(선택)</span>
                </label>
                <select
                  id="reserve-program"
                  value={selectedProgram}
                  onChange={(e) => setSelectedProgram(e.target.value)}
                  className="w-full min-h-[46px] px-4 bg-[#F6F2EC] border border-[#D9CFC3] text-sm text-[#3B2F2A]"
                >
                  <option value="">방문 후 상담을 통해 선택하겠습니다</option>
                  {PROGRAMS.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.number} {p.titleKo} ({p.titleEn}) · {p.priceFormatted}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer min-h-[44px] py-1">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#3B2F2A] shrink-0"
                  />
                  <span className="text-xs sm:text-sm text-[#3B2F2A] leading-relaxed">
                    {VISIT_COPY.consentLabel}{' '}
                    <Link
                      to="/privacy"
                      className="underline underline-offset-4 text-[#5E6B55] hover:text-[#3B2F2A]"
                    >
                      개인정보처리방침 보기
                    </Link>
                  </span>
                </label>
              </div>

              {errorMessage && (
                <p role="alert" className="text-xs sm:text-sm text-[#8F3B2E] font-medium">
                  {errorMessage}
                </p>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#6E5F58]">
                  ※ 포트폴리오 데모 폼으로 실제 전송 및 저장은 이루어지지 않습니다.
                </p>
                <button
                  type="submit"
                  className="min-h-[48px] px-9 bg-[#3B2F2A] text-[#F6F2EC] text-xs tracking-[0.16em] hover:bg-[#52433D] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {VISIT_COPY.submitButton}
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>

      {/* Demo Submission Toast */}
      <AnimatePresence>
        {toastVisible && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] bg-[#3B2F2A] text-[#F6F2EC] px-6 py-4 text-xs sm:text-sm shadow-lg border border-[#E8DFD3]/25 text-center"
          >
            {VISIT_COPY.demoToast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
