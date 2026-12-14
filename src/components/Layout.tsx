import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, Phone, Calendar, X } from 'lucide-react';
import { BRAND, HOME_COPY, NAV_ARIA, NAVIGATION } from '../content';
import { useLanguage } from '../context/LanguageContext';
import { OreeLogo } from './OreeLogo';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const { lang, setLang } = useLanguage();
  const prefersReduced = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [footerToast, setFooterToast] = useState<string | null>(null);

  const isHome = pathname === '/';
  const isTransparentHeader = isHome && !scrolled && !mobileMenuOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll management on route or hash changes
  useEffect(() => {
    setMobileMenuOpen(false);
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        }, 80);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash, prefersReduced]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const showSampleSocialToast = (channel: string) => {
    setFooterToast(`${channel} 채널은 포트폴리오용 가상 링크입니다.`);
    window.setTimeout(() => {
      setFooterToast(null);
    }, 3200);
  };

  const handleGoReserve = () => {
    setMobileMenuOpen(false);
    if (pathname === '/visit') {
      const el = document.getElementById('reserve');
      el?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    } else {
      navigate('/visit#reserve');
    }
  };

  const reserveLabel = HOME_COPY[lang].reserveButton;
  const navItems = NAVIGATION[lang];
  const navAria = NAV_ARIA[lang];
  const isKr = lang === 'KR';

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F2EC] text-[#3B2F2A]">
      {/* Skip to content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#3B2F2A] focus:text-[#F6F2EC] focus:px-4 focus:py-2 focus:text-sm"
      >
        본문 바로가기
      </a>

      {/* Header */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          isTransparentHeader
            ? 'bg-gradient-to-b from-[#3B2F2A]/35 to-transparent border-b border-transparent'
            : 'bg-[#F6F2EC]/95 backdrop-blur-md border-b border-[#D9CFC3]'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-6">
          {/* Brand */}
          <Link
            to="/"
            aria-label={navAria.homeLink}
            className="inline-flex items-center min-h-[44px]"
          >
            <OreeLogo inverted={isTransparentHeader} />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label={navAria.primaryNav} className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isKr ? 'text-[13px] tracking-[0.05em]' : 'text-xs tracking-[0.2em]'
                  } ${
                    isTransparentHeader
                      ? isActive
                        ? 'text-[#F6F2EC] font-medium'
                        : 'text-[#F6F2EC]/85 hover:text-[#F6F2EC]'
                      : isActive
                        ? 'text-[#3B2F2A] font-medium'
                        : 'text-[#3B2F2A]/70 hover:text-[#3B2F2A]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      className={`absolute left-0 right-0 bottom-0 h-px transition-opacity duration-200 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      } ${isTransparentHeader ? 'bg-[#F6F2EC]' : 'bg-[#3B2F2A]'}`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <div
              role="group"
              aria-label={navAria.languageGroup}
              className={`flex items-center gap-1.5 text-xs tracking-[0.14em] ${
                isTransparentHeader ? 'text-[#F6F2EC]/75' : 'text-[#6E5F58]'
              }`}
            >
              <button
                type="button"
                onClick={() => setLang('KR')}
                aria-pressed={lang === 'KR'}
                className={`px-1.5 py-2 min-h-[40px] cursor-pointer transition-colors whitespace-nowrap ${
                  lang === 'KR'
                    ? isTransparentHeader
                      ? 'text-[#F6F2EC] font-semibold underline underline-offset-4'
                      : 'text-[#3B2F2A] font-semibold underline underline-offset-4'
                    : 'hover:opacity-100 opacity-70'
                }`}
              >
                KR
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => setLang('EN')}
                aria-pressed={lang === 'EN'}
                className={`px-1.5 py-2 min-h-[40px] cursor-pointer transition-colors whitespace-nowrap ${
                  lang === 'EN'
                    ? isTransparentHeader
                      ? 'text-[#F6F2EC] font-semibold underline underline-offset-4'
                      : 'text-[#3B2F2A] font-semibold underline underline-offset-4'
                    : 'hover:opacity-100 opacity-70'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={handleGoReserve}
              className={`px-5 py-2.5 min-h-[42px] text-xs tracking-[0.12em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 border ${
                isTransparentHeader
                  ? 'border-[#F6F2EC]/70 text-[#F6F2EC] hover:bg-[#F6F2EC] hover:text-[#3B2F2A]'
                  : 'border-[#3B2F2A] bg-[#3B2F2A] text-[#F6F2EC] hover:bg-[#52433D]'
              }`}
            >
              {reserveLabel}
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex lg:hidden items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setLang(lang === 'KR' ? 'EN' : 'KR')}
              aria-label={lang === 'KR' ? '영문으로 전환' : '한국어로 전환'}
              className={`min-w-[44px] min-h-[44px] flex items-center justify-center text-xs tracking-[0.14em] cursor-pointer ${
                isTransparentHeader ? 'text-[#F6F2EC]' : 'text-[#3B2F2A]'
              }`}
            >
              {lang === 'KR' ? 'EN' : 'KR'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? navAria.closeMenu : navAria.openMenu}
              aria-expanded={mobileMenuOpen}
              className={`min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer ${
                isTransparentHeader ? 'text-[#F6F2EC]' : 'text-[#3B2F2A]'
              }`}
            >
              {mobileMenuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#F6F2EC] text-[#3B2F2A] flex flex-col justify-between px-6 py-5 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label={navAria.mobileDialog}
          >
            <div className="flex items-center justify-between h-11">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} aria-label={navAria.homeLink}>
                <OreeLogo />
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label={navAria.closeMenu}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#3B2F2A] cursor-pointer"
              >
                <X size={24} strokeWidth={1.4} />
              </button>
            </div>

            <nav aria-label={navAria.mobileNav} className="my-auto py-8 flex flex-col gap-5">
              {navItems.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: prefersReduced ? 0 : 0.08 + idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <NavLink
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `block py-1 font-serif-ko font-light leading-tight transition-colors ${
                        isKr
                          ? 'text-[clamp(1.85rem,8vw,2.9rem)] tracking-[0.02em]'
                          : 'text-[clamp(2rem,9vw,3.2rem)] tracking-[0.12em]'
                      } ${
                        isActive ? 'text-[#5E6B55]' : 'text-[#3B2F2A] hover:text-[#5E6B55]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="pt-6 border-t border-[#D9CFC3] flex flex-col gap-4">
              <div className="flex items-center justify-between text-xs text-[#6E5F58]">
                <span>{BRAND.businessInfo.hours}</span>
                <div className="flex items-center gap-2 tracking-[0.14em]">
                  <button
                    type="button"
                    onClick={() => setLang('KR')}
                    className={`min-h-[44px] px-2 cursor-pointer ${
                      lang === 'KR' ? 'text-[#3B2F2A] font-semibold underline underline-offset-4' : ''
                    }`}
                  >
                    KR
                  </button>
                  <span>/</span>
                  <button
                    type="button"
                    onClick={() => setLang('EN')}
                    className={`min-h-[44px] px-2 cursor-pointer ${
                      lang === 'EN' ? 'text-[#3B2F2A] font-semibold underline underline-offset-4' : ''
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={handleGoReserve}
                className="w-full min-h-[48px] bg-[#3B2F2A] text-[#F6F2EC] text-sm tracking-[0.12em] cursor-pointer hover:bg-[#52433D] transition-colors"
              >
                {reserveLabel}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Desktop Fixed Circular RESERVE Button */}
      <button
        type="button"
        onClick={handleGoReserve}
        aria-label="예약 문의 페이지로 이동"
        className="hidden md:flex fixed bottom-8 right-8 z-30 w-20 h-20 rounded-full bg-[#3B2F2A] text-[#F6F2EC] border border-[#E8DFD3]/30 shadow-sm flex-col items-center justify-center gap-1 cursor-pointer transition-transform duration-200 hover:scale-105 hover:bg-[#4C3E38]"
      >
        <span className="font-display text-xs tracking-[0.2em]">RESERVE</span>
        <span className="text-[10px] text-[#E8DFD3]/80">예약 문의</span>
      </button>

      {/* Mobile Fixed Bottom Action Bar (Height 56px, keeps footer padded above) */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-30 h-14 bg-[#F6F2EC]/95 backdrop-blur-md border-t border-[#D9CFC3] grid grid-cols-2"
        role="region"
        aria-label="모바일 빠른 예약 및 전화 바"
      >
        <a
          href={`tel:${BRAND.businessInfo.phone}`}
          className="flex items-center justify-center gap-2 min-h-[44px] text-xs font-medium tracking-[0.06em] text-[#3B2F2A] border-r border-[#D9CFC3] active:bg-[#E8DFD3]"
        >
          <Phone size={15} strokeWidth={1.6} aria-hidden="true" />
          <span>전화하기</span>
        </a>
        <button
          type="button"
          onClick={handleGoReserve}
          className="flex items-center justify-center gap-2 min-h-[44px] bg-[#3B2F2A] text-[#F6F2EC] text-xs font-medium tracking-[0.06em] cursor-pointer active:bg-[#52433D]"
        >
          <Calendar size={15} strokeWidth={1.6} aria-hidden="true" />
          <span>예약 문의</span>
        </button>
      </div>

      {/* Footer */}
      <footer className="bg-[#EFE9DF] border-t border-[#D9CFC3] text-[#3B2F2A] pt-16 md:pt-20 pb-24 md:pb-12">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#D9CFC3]">
            <div className="lg:col-span-5 space-y-4">
              <OreeLogo />
              <p className="font-display text-2xl sm:text-3xl tracking-[0.12em] font-light text-[#3B2F2A]">
                {BRAND.slogan}
              </p>
              <p className="text-sm text-[#6E5F58] leading-relaxed max-w-md">
                {BRAND.taglineKo}
              </p>
            </div>

            <div className="lg:col-span-4 space-y-2.5 text-xs sm:text-[13px] text-[#5C4E47] leading-relaxed">
              <p className="text-[11px] tracking-[0.16em] text-[#6E5F58] mb-2">
                BUSINESS INFORMATION · {BRAND.businessInfo.sampleLabel}
              </p>
              <p>
                상호: {BRAND.businessInfo.companyName} · 대표: {BRAND.businessInfo.representative}
              </p>
              <p>주소: {BRAND.businessInfo.address}</p>
              <p className="tabular-nums">
                전화: {BRAND.businessInfo.phone} · 사업자등록번호: {BRAND.businessInfo.businessNumber}
              </p>
              <p>{BRAND.businessInfo.licenseNumber}</p>
            </div>

            <div className="lg:col-span-3 flex flex-col justify-between gap-6">
              <nav
                aria-label={navAria.footerNav}
                className={`flex flex-wrap gap-x-5 gap-y-2 text-[#5C4E47] ${
                  isKr ? 'text-[13px] tracking-[0.05em]' : 'text-xs tracking-[0.14em]'
                }`}
              >
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="hover:text-[#3B2F2A] py-1 whitespace-nowrap transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/privacy"
                  className="hover:text-[#3B2F2A] py-1 whitespace-nowrap font-medium text-[#3B2F2A] tracking-[0.05em] transition-colors"
                >
                  개인정보처리방침
                </Link>
              </nav>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => showSampleSocialToast('Instagram')}
                  aria-label="인스타그램 (포트폴리오 샘플)"
                  className="min-w-[44px] min-h-[44px] border border-[#D9CFC3] flex items-center justify-center text-[#3B2F2A] hover:bg-[#E8DFD3] transition-colors cursor-pointer"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => showSampleSocialToast('YouTube')}
                  aria-label="유튜브 (포트폴리오 샘플)"
                  className="min-w-[44px] min-h-[44px] border border-[#D9CFC3] flex items-center justify-center text-[#3B2F2A] hover:bg-[#E8DFD3] transition-colors cursor-pointer"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
                    <polygon points="10,9.2 15.5,12 10,14.8" fill="currentColor" stroke="none" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#6E5F58]">
            <p className="leading-relaxed">{BRAND.disclaimer.portfolioFooter}</p>
            <p className="shrink-0 tabular-nums">© 2026 ORÉE AESTHETIC ATELIER (Sample).</p>
          </div>
        </div>
      </footer>

      {/* Polite Footer Toast for Sample Social Channels */}
      <AnimatePresence>
        {footerToast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#3B2F2A] text-[#F6F2EC] px-5 py-3 text-xs sm:text-sm tracking-wide shadow-md whitespace-nowrap"
          >
            {footerToast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
