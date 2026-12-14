import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { HOME_COPY, MEDIA } from '../content';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './Reveal';

export function RitualFilmSection() {
  const { lang } = useLanguage();
  const copy = HOME_COPY[lang];
  const prefersReduced = Boolean(useReducedMotion());

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [videoMissing, setVideoMissing] = useState(false);

  // Interactive fallback playback when public/videos/ritual.mp4 is not uploaded yet
  const [fallbackPlaying, setFallbackPlaying] = useState(false);
  const [cueIndex, setCueIndex] = useState(0);

  useEffect(() => {
    if (!fallbackPlaying) return;
    const interval = window.setInterval(() => {
      setCueIndex((prev) => (prev + 1) % copy.filmVttPreviewCues.length);
    }, 4200);
    return () => window.clearInterval(interval);
  }, [fallbackPlaying, copy.filmVttPreviewCues.length]);

  const handleStartFilm = () => {
    setHasStarted(true);
    if (videoMissing) {
      setFallbackPlaying(true);
      return;
    }
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        setVideoMissing(true);
        setFallbackPlaying(true);
      });
    }
  };

  return (
    <section
      aria-labelledby="ritual-film-heading"
      className="py-24 md:py-32 bg-[#EFE9DF] border-b border-[#D9CFC3]"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs tracking-[0.24em] text-[#5E6B55] mb-3">{copy.filmEyebrow}</p>
            <h2
              id="ritual-film-heading"
              className="font-serif-ko text-[clamp(1.45rem,3.4vw,2.1rem)] font-light text-[#3B2F2A] leading-snug"
            >
              {copy.filmTitle}
            </h2>
          </div>
          <p className="text-xs text-[#6E5F58] tracking-[0.06em]">{copy.filmLabel}</p>
        </Reveal>

        <Reveal>
          <div className="relative aspect-video w-full overflow-hidden border border-[#D9CFC3] bg-[#E8DFD3]">
            {/* Native HTML5 Video (No autoplay, click-to-play, controls shown, Korean VTT track linked) */}
            {!videoMissing && (
              <video
                ref={videoRef}
                src={MEDIA.ritualVideo}
                poster={MEDIA.ritualPoster}
                controls={hasStarted}
                playsInline
                preload="metadata"
                onError={() => {
                  setVideoMissing(true);
                  if (hasStarted) setFallbackPlaying(true);
                }}
                className={`w-full h-full object-cover ${hasStarted ? 'block' : 'hidden'}`}
              >
                <track
                  kind="subtitles"
                  src={MEDIA.ritualSubtitleKo}
                  srcLang="ko"
                  label="한국어"
                  default
                />
              </video>
            )}

            {/* Pre-play Cover OR Ivory-Sand Animated Fallback Player when mp4 file is absent */}
            {(!hasStarted || videoMissing) && (
              <div className="relative w-full h-full">
                <div
                  className="absolute inset-0 oree-video-fallback"
                  style={{
                    animationPlayState:
                      !fallbackPlaying || prefersReduced ? 'paused' : 'running',
                  }}
                  aria-hidden="true"
                />
                <img
                  src={MEDIA.images.manualHands}
                  alt="오레 리추얼 필름 대표 이미지: 따뜻한 손길로 보습 오일을 준비하는 모습"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                    fallbackPlaying ? 'opacity-45' : 'opacity-80'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#2A201C]/78 via-[#3B2F2A]/25 to-transparent"
                />

                {!hasStarted ? (
                  <div className="relative z-10 h-full flex flex-col items-center justify-center p-6 text-center text-[#F6F2EC]">
                    <button
                      type="button"
                      onClick={handleStartFilm}
                      aria-label={copy.filmClickToPlay}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#F6F2EC]/80 bg-[#2A201C]/40 backdrop-blur-sm flex items-center justify-center text-[#F6F2EC] hover:bg-[#F6F2EC] hover:text-[#3B2F2A] transition-colors cursor-pointer"
                    >
                      <Play size={22} strokeWidth={1.5} className="ml-0.5" aria-hidden="true" />
                    </button>
                    <p className="mt-4 font-display text-lg sm:text-xl tracking-[0.14em]">
                      ORÉE RITUAL FILM
                    </p>
                    <p className="mt-1 text-xs text-[#E8DFD3]">{copy.filmClickToPlay}</p>
                  </div>
                ) : (
                  <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-8 text-[#F6F2EC]">
                    <div className="flex items-center justify-between text-[11px] tracking-[0.14em] text-[#E8DFD3]">
                      <span>RITUAL CONCEPT PREVIEW · VTT CC (KO)</span>
                      <span className="tabular-nums">
                        {String(cueIndex + 1).padStart(2, '0')} /{' '}
                        {String(copy.filmVttPreviewCues.length).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Subtitle Cue Display */}
                    <div className="my-auto max-w-2xl mx-auto text-center px-3">
                      <p
                        aria-live="polite"
                        className="inline-block bg-[#2A201C]/75 px-4 py-2.5 font-serif-ko text-sm sm:text-base md:text-lg font-light leading-relaxed text-[#F6F2EC]"
                      >
                        {copy.filmVttPreviewCues[cueIndex]}
                      </p>
                    </div>

                    {/* Accessible Playback Controls */}
                    <div className="flex items-center justify-between gap-4 border-t border-[#F6F2EC]/25 pt-3">
                      <button
                        type="button"
                        onClick={() => setFallbackPlaying((v) => !v)}
                        aria-label={fallbackPlaying ? '영상 일시정지' : '영상 재생'}
                        className="min-w-[44px] min-h-[44px] px-3 flex items-center gap-2 text-xs tracking-[0.12em] hover:text-[#E8DFD3] cursor-pointer"
                      >
                        {fallbackPlaying ? (
                          <Pause size={15} strokeWidth={1.6} aria-hidden="true" />
                        ) : (
                          <Play size={15} strokeWidth={1.6} aria-hidden="true" />
                        )}
                        <span>{fallbackPlaying ? 'PAUSE' : 'PLAY'}</span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        {copy.filmVttPreviewCues.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setCueIndex(idx)}
                            aria-label={`자막 ${idx + 1}번째 구간으로 이동`}
                            className={`h-1.5 transition-all cursor-pointer ${
                              idx === cueIndex ? 'w-7 bg-[#F6F2EC]' : 'w-3 bg-[#F6F2EC]/40'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mandatory Text Alternative Paragraph & AI Concept Label */}
          <div className="mt-6 flex flex-col md:flex-row md:items-start justify-between gap-4 text-xs sm:text-sm text-[#5C4E47] leading-relaxed">
            <p className="max-w-3xl">{copy.filmAltParagraph}</p>
            <span className="shrink-0 text-xs text-[#6E5F58] border-t md:border-t-0 pt-2 md:pt-0 border-[#D9CFC3]">
              ※ {copy.filmLabel}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
