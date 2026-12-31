import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { COPY, GALLERY_ITEMS, type Lang } from '@/data/siteConfig';
import { BrushDivider } from '@/components/brand/LodgeOrnaments';
import { cn } from '@/lib/utils';

/**
 * Curtain Wipe Gallery — exact architectural signature extracted from Workflow #6 SOTD teardown!
 * - Incoming photo uncovers via side-anchored GPU `clip-path: inset(...)` curtain
 * - Image inside counter-scales `1.14 → 1.0` over 0.78s cubic-bezier(0.77, 0, 0.175, 1)
 * - Desktop floating warm pill (`Prev` / `Next`) tracks pointer (+15px offset)
 * - Mobile: touch swipe + tap left/right halves + explicit 48x48 Prev/Next controls
 * - Full keyboard ArrowLeft / ArrowRight + reduced-motion crossfade
 */
export function CurtainGallery({ lang }: { lang: Lang }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [pillSide, setPillSide] = useState<'prev' | 'next'>('next');
  const [pillVisible, setPillVisible] = useState(false);
  const pillRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const reduced = useReducedMotion();
  const isRtl = lang === 'he';

  const count = GALLERY_ITEMS.length;
  const active = GALLERY_ITEMS[index];

  const step = useCallback(
    (delta: 1 | -1) => {
      setDirection(delta);
      setIndex((curr) => (curr + delta + count) % count);
    },
    [count]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
        return;
      }
      if (e.key === 'ArrowRight') step(isRtl ? -1 : 1);
      if (e.key === 'ArrowLeft') step(isRtl ? 1 : -1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step, isRtl]);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const isLeftHalf = x < rect.width / 2;
    setPillSide(isRtl ? (isLeftHalf ? 'next' : 'prev') : isLeftHalf ? 'prev' : 'next');
    if (pillRef.current) {
      pillRef.current.style.transform = `translate3d(${x + 15}px, ${y + 15}px, 0)`;
    }
  };

  const onStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const isLeftHalf = e.clientX - rect.left < rect.width / 2;
    const goNext = isRtl ? isLeftHalf : !isLeftHalf;
    step(goNext ? 1 : -1);
  };

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 42) {
      const swipedLeft = dx < 0;
      step(isRtl ? (swipedLeft ? -1 : 1) : swipedLeft ? 1 : -1);
    }
  };

  // Side-anchored curtain reveal direction (mirrors cleanly for RTL!)
  const enterFromRight = isRtl ? direction === -1 : direction === 1;
  const clipInitial = enterFromRight ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)';

  return (
    <section id="gallery" className="basalt-surface relative pb-0 pt-16 text-[#fbf6ee] md:pt-24">
      <div className="mx-auto max-w-[1320px] px-4 md:px-7">
        {/* Pull-quote (SOTD gallery prelude) */}
        <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          <blockquote className="font-script text-2xl font-semibold leading-snug text-[#f4ece0] md:text-[2.1rem]">
            {COPY.gallery.quote[lang]}
          </blockquote>
          <p className="mt-3 text-sm font-semibold text-[#e8ae54]">
            {COPY.gallery.quoteBy[lang]}
          </p>
        </div>

        {/* Curtain Wipe Stage */}
        <div className="timber-frame mx-auto max-w-[1160px]">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label={isRtl ? 'גלריית התמונות של GO.Land' : 'GO.Land Photo Gallery'}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setPillVisible(true)}
            onPointerLeave={() => setPillVisible(false)}
            onPointerMove={onPointerMove}
            onClick={onStageClick}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            className="relative aspect-[4/3] w-full cursor-pointer select-none overflow-hidden rounded-[1.1rem] bg-[#14100d] md:aspect-[16/9]"
          >
            <AnimatePresence initial={false} mode="sync">
              <motion.div
                key={active.id}
                initial={
                  reduced
                    ? { opacity: 0 }
                    : { clipPath: clipInitial, zIndex: 3 }
                }
                animate={
                  reduced
                    ? { opacity: 1 }
                    : { clipPath: 'inset(0% 0% 0% 0%)', zIndex: 3 }
                }
                exit={
                  reduced
                    ? { opacity: 0 }
                    : { opacity: 0.99, zIndex: 1, x: enterFromRight ? '-4%' : '4%' }
                }
                transition={{
                  duration: reduced ? 0.22 : 0.78,
                  ease: [0.77, 0, 0.175, 1],
                }}
                className="absolute inset-0 will-change-[clip-path,transform]"
              >
                <motion.img
                  src={active.src}
                  alt={active.alt[lang]}
                  initial={reduced ? { scale: 1 } : { scale: 1.14 }}
                  animate={{ scale: 1 }}
                  transition={{
                    duration: reduced ? 0.01 : 0.82,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  className="size-full object-cover"
                  draggable={false}
                />
                {/* Soft curtain vignette + caption bar */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14100d]/88 via-[#14100d]/35 to-transparent px-4 pb-4 pt-12 md:px-7 md:pb-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#35502f]/90 px-2.5 py-0.5 text-[11px] font-bold text-[#fbf6ee]">
                      {active.locationLabel[lang]}
                    </span>
                    {active.isIllustrative && (
                      <span className="rounded-full border border-[#e8ae54]/45 bg-[#201b17]/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#e8ae54]">
                        {COPY.gallery.illustrativeTag[lang]}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 font-display text-base font-bold text-[#fbf6ee] md:text-xl">
                    {active.caption[lang]}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Desktop cursor-following warm pill (Prev / Next) */}
            <div
              ref={pillRef}
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute left-0 top-0 z-20 hidden h-7 overflow-hidden rounded-full bg-[#fbf6ee] px-3.5 text-xs font-extrabold text-[#201b17] shadow-lg transition-opacity duration-200 md:block',
                pillVisible ? 'opacity-100' : 'opacity-0'
              )}
              style={{ transform: 'translate3d(40px, 40px, 0)' }}
            >
              <div
                className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.165,0.84,0.44,1)]"
                style={{
                  transform: pillSide === 'prev' ? 'translateY(0)' : 'translateY(-28px)',
                }}
              >
                <span className="flex h-7 items-center justify-center">{COPY.gallery.prev[lang]}</span>
                <span className="flex h-7 items-center justify-center">{COPY.gallery.next[lang]}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Counter, Olive Notch Progress Bar & Explicit Accessible Controls */}
        <div className="mx-auto mt-5 flex max-w-[1160px] flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-display text-lg font-black text-[#e8ae54] tabular-nums" dir="ltr">
              {index + 1} / {count}
            </span>
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Gallery slides">
              {GALLERY_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === index}
                  aria-label={`${idx + 1}: ${item.locationLabel[lang]}`}
                  onClick={() => {
                    setDirection(idx > index ? 1 : -1);
                    setIndex(idx);
                  }}
                  className={cn(
                    'h-2 rounded-full transition-[width,background-color] duration-300',
                    idx === index ? 'w-7 bg-[#e8ae54]' : 'w-2 bg-[#fbf6ee]/30 hover:bg-[#fbf6ee]/55'
                  )}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={COPY.gallery.prev[lang]}
              className="press-detent mobile-tap-safe inline-flex items-center gap-1.5 rounded-full border border-[#e8dcc8]/30 bg-[#2c241e] px-4 py-2 text-sm font-bold text-[#fbf6ee] hover:bg-[#3b2f26]"
            >
              {isRtl ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
              <span>{COPY.gallery.prev[lang]}</span>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={COPY.gallery.next[lang]}
              className="press-detent mobile-tap-safe inline-flex items-center gap-1.5 rounded-full bg-[#e8ae54] px-4 py-2 text-sm font-extrabold text-[#1d1610] hover:bg-[#f0bd6b]"
            >
              <span>{COPY.gallery.next[lang]}</span>
              {isRtl ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
            </button>
          </div>
        </div>
      </div>

      <BrushDivider topColor="#201b17" bottomColor="#f4ece0" className="mt-16 md:mt-24 -mb-px" />
    </section>
  );
}
