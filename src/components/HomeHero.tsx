import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { HOME_COPY, MEDIA } from '../content';
import { useLanguage } from '../context/LanguageContext';

export function HomeHero() {
  const { lang } = useLanguage();
  const copy = HOME_COPY[lang];
  const prefersReduced = useReducedMotion();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches);
      setVideoReady(false);
      setVideoFailed(false);
    };
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const videoSrc = isMobile ? MEDIA.heroMobileVideo : MEDIA.heroDesktopVideo;
  const posterSrc = isMobile ? MEDIA.heroMobilePoster : MEDIA.heroDesktopPoster;

  const handleTogglePlay = () => {
    if (videoRef.current && !videoFailed && !prefersReduced) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {
          setVideoFailed(true);
        });
        setIsPaused(false);
      } else {
        videoRef.current.pause();
        setIsPaused(true);
      }
    } else {
      setIsPaused((prev) => !prev);
    }
  };

  const line1Words = copy.heroLine1.split(' ');
  const line2Words = copy.heroLine2.split(' ');

  return (
    <section
      aria-label="오레 에스테틱 아틀리에 메인 히어로"
      className="relative w-full h-[100svh] min-h-[600px] max-h-[1080px] overflow-hidden bg-[#E8DFD3]"
    >
      {/* Animated ivory-to-sand fallback layer (always rendered underneath to prevent CLS) */}
      <div
        className="absolute inset-0 oree-video-fallback"
        style={{
          animationPlayState: isPaused || prefersReduced ? 'paused' : 'running',
        }}
        aria-hidden="true"
      />

      {/* High-resolution editorial atelier backdrop poster (instant load, zero broken states) */}
      <img
        src={MEDIA.images.heroAtelier}
        alt="햇살이 스며드는 오레 에스테틱 아틀리에의 아이보리 린넨 프라이빗 룸"
        loading="eager"
        decoding="async"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
          videoReady && !videoFailed && !prefersReduced ? 'opacity-0' : 'opacity-85'
        }`}
      />

      {/* Optional background video (loads when public/videos/hero-*.mp4 is provided; disabled for prefers-reduced-motion) */}
      {!prefersReduced && !videoFailed && (
        <video
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Measured warm cocoa scrim ensuring WCAG AA/AAA text legibility across mobile & desktop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#2A201C]/78 via-[#3B2F2A]/35 to-[#3B2F2A]/25 md:bg-gradient-to-r md:from-[#2A201C]/72 md:via-[#3B2F2A]/38 md:to-[#3B2F2A]/18"
      />

      {/* Hero Editorial Typography: Bottom-aligned on mobile, centered-left on desktop */}
      <div className="relative z-10 h-full max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col justify-end pb-28 md:justify-center md:pb-0">
        <div className="max-w-2xl text-[#F6F2EC]">
          <motion.p
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-[11px] sm:text-xs tracking-[0.26em] text-[#E8DFD3] mb-5"
          >
            {copy.heroLabel}
          </motion.p>

          <h1 className="font-display font-light text-[clamp(2.75rem,7.2vw,5.75rem)] leading-[1.03] tracking-[0.04em] text-[#F6F2EC]">
            <span className="block">
              {line1Words.map((word, idx) => (
                <motion.span
                  key={`l1-${word}-${idx}`}
                  initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 1.0,
                    delay: prefersReduced ? 0 : 0.14 + idx * 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block mr-[0.26em]"
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <span className="block italic font-light text-[#EFE8DD]">
              {line2Words.map((word, idx) => (
                <motion.span
                  key={`l2-${word}-${idx}`}
                  initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 1.0,
                    delay: prefersReduced ? 0 : 0.44 + idx * 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block mr-[0.26em]"
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.0,
              delay: prefersReduced ? 0 : 0.82,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 font-serif-ko text-base sm:text-lg md:text-[1.2rem] font-light text-[#F6F2EC]/92 leading-relaxed"
          >
            {copy.heroSub}
          </motion.p>
        </div>
      </div>

      {/* Accessible Pause/Play Toggle (top-right below header on mobile, bottom-left on desktop) */}
      {!prefersReduced && (
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPaused ? copy.playVideo : copy.pauseVideo}
          aria-pressed={isPaused}
          className="absolute top-20 right-5 sm:right-8 md:top-auto md:right-auto md:bottom-8 md:left-8 z-20 min-w-[44px] min-h-[44px] px-3 flex items-center justify-center gap-2 border border-[#F6F2EC]/45 bg-[#2A201C]/35 backdrop-blur-sm text-[#F6F2EC] hover:bg-[#2A201C]/60 transition-colors cursor-pointer"
        >
          {isPaused ? (
            <Play size={14} strokeWidth={1.6} aria-hidden="true" />
          ) : (
            <Pause size={14} strokeWidth={1.6} aria-hidden="true" />
          )}
          <span className="text-[11px] tracking-[0.16em] hidden sm:inline">
            {isPaused ? 'PLAY' : 'PAUSE'}
          </span>
        </button>
      )}

      {/* Bottom-center Scroll Cue Line Animation */}
      <div
        aria-hidden="true"
        className="hidden md:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-2.5 text-[#F6F2EC]/80"
      >
        <span className="text-[10px] tracking-[0.26em]">{copy.scrollLabel}</span>
        <span className="w-px h-11 bg-[#F6F2EC]/25 overflow-hidden relative block">
          <span className="oree-scroll-cue absolute inset-x-0 top-0 h-full bg-[#F6F2EC]" />
        </span>
      </div>
    </section>
  );
}
