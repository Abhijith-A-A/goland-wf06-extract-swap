import { useEffect, useRef, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { HeartHandshake, ChevronLeft, ChevronRight } from 'lucide-react';
import { COPY, ORBIT_ITEMS, type Lang } from '@/data/siteConfig';
import { NumberTicker } from '@/components/ui/number-ticker';
import { LodgeMedallion3D } from '@/components/brand/LodgeMedallion3D';
import { OliveSprig } from '@/components/brand/LodgeOrnaments';
import { cn } from '@/lib/utils';

const BASE_ANGLES_DEG = [325, 253, 220, 140, 68, 35];

/**
 * Orbiting Photo Ring — clean-room rebuild of Workflow #6 SOTD signature!
 * - 6 rounded/vignetted lodge photos on a ResizeObserver-measured ellipse
 * - Driven directly via DOM refs (`el.style.transform`) — ZERO React re-renders per frame
 * - Pauses completely offscreen via IntersectionObserver + visibilitychange
 * - Slows to 0.25x & pops hovered frame caption; static under prefers-reduced-motion
 * - Gracefully swaps to an Embla swipe carousel on mobile (<768px)
 */
export function CommunityOrbit({ lang }: { lang: Lang }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hoveredIdxRef = useRef<number | null>(null);
  const [hoveredCaption, setHoveredCaption] = useState<string | null>(null);
  const isRtl = lang === 'he';

  // Mobile Embla carousel
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    direction: isRtl ? 'rtl' : 'ltr',
    align: 'center',
  });

  useEffect(() => {
    emblaApi?.reInit({
      loop: true,
      direction: isRtl ? 'rtl' : 'ltr',
      align: 'center',
    });
  }, [isRtl, emblaApi]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let angleOffset = 0;
    let spread = prefersReduced ? 1 : 0;
    let inView = false;
    let hidden = document.hidden;
    let rafId = 0;
    let lastTime = performance.now();

    let rx = 440;
    let ry = 235;

    const measure = () => {
      const w = stage.clientWidth || 1200;
      const h = stage.clientHeight || 760;
      rx = Math.max(430, Math.min(w * 0.44, 575));
      ry = Math.max(265, Math.min(h * 0.39, 305));
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(stage);

    const place = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.67, 2.5);
      lastTime = now;

      if (!prefersReduced && inView && !hidden) {
        if (spread < 1) {
          spread = Math.min(1, spread + 0.025 * dt);
        }
        const speedFactor = hoveredIdxRef.current !== null ? 0.22 : 1;
        angleOffset += 0.00175 * dt * speedFactor;
      }

      const easedSpread = 1 - Math.pow(1 - spread, 3);

      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const baseRad = (BASE_ANGLES_DEG[i] * Math.PI) / 180;
        const theta = baseRad * easedSpread + angleOffset;
        const x = Math.cos(theta) * rx * easedSpread;
        const y = Math.sin(theta) * ry * easedSpread;
        // Depth cue: bottom photos slightly larger & crisper in front; top slightly softer
        const depth = (Math.sin(theta) + 1) / 2; // 0 top .. 1 bottom
        const isHovered = hoveredIdxRef.current === i;
        const scale = isHovered ? 1.12 : 0.84 + depth * 0.16;
        const opacity = isHovered ? 1 : 0.78 + depth * 0.22;

        el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = `${(prefersReduced ? opacity : opacity * easedSpread).toFixed(2)}`;
        el.style.zIndex = `${isHovered ? 30 : 8}`;
      });

      if (!prefersReduced && inView && !hidden) {
        rafId = requestAnimationFrame(place);
      }
    };

    // Draw initial static layout immediately (works for reduced motion & initial paint)
    place(performance.now());

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView && !hidden && !prefersReduced) {
          lastTime = performance.now();
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(place);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.08 }
    );
    io.observe(stage);

    const onVis = () => {
      hidden = document.hidden;
      if (!hidden && inView && !prefersReduced) {
        lastTime = performance.now();
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(place);
      } else {
        cancelAnimationFrame(rafId);
      }
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const stats = [
    { value: 10, suffix: '', label: { he: 'מסלולי באולינג', en: 'Bowling lanes' } },
    { value: 17, suffix: '+', label: { he: 'מצבי לייזר טאג', en: 'Laser tag modes' } },
    { value: 30, suffix: '%', label: { he: 'הנחה לחיילים', en: 'Off for IDF ID' } },
    { value: 10, suffix: '%', label: { he: 'לצדקה מתזרים חיובי', en: 'Cash flow to charity' } },
  ];

  return (
    <section id="about" className="relative scroll-mt-20 overflow-x-clip bg-[#f4ece0] py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-4 md:px-7">
        {/* Desktop Orbiting Photo Ring Stage */}
        <div
          ref={stageRef}
          className="relative hidden min-h-[760px] w-full items-center justify-center md:flex"
        >
          {/* Subtle elliptical compass hairline */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 760"
            className="pointer-events-none absolute inset-0 size-full opacity-25"
            preserveAspectRatio="none"
          >
            <ellipse
              cx="600"
              cy="380"
              rx="510"
              ry="290"
              fill="none"
              stroke="#6b4423"
              strokeWidth="1.2"
              strokeDasharray="6 8"
            />
          </svg>

          {/* Centered Story + 3D Lodge Medallion */}
          <div className="relative z-20 flex max-w-[460px] flex-col items-center rounded-[2rem] border border-[#d5c5ad]/90 bg-[#fbf6ee]/96 px-7 py-6 text-center shadow-[var(--shadow-lodge-md)] backdrop-blur-sm">
            <div className="mb-3 flex items-center gap-3">
              <LodgeMedallion3D
                className="size-20 shrink-0"
                label={isRtl ? 'מדליון באולינג תלת-ממדי של GO.Land' : 'GO.Land 3D wooden bowling pin medallion'}
              />
              <div className="text-start">
                <OliveSprig className="mb-1 h-4 w-12" />
                <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#35502f]">
                  <HeartHandshake className="size-3.5 text-[#c98229]" />
                  <span>{isRtl ? 'אודות GO.Land' : 'About GO.Land'}</span>
                </p>
                <p className="font-script text-sm text-[#6b4423]">
                  {isRtl ? 'תושבים למען תושבים' : 'Alan & Chana Frazin'}
                </p>
              </div>
            </div>

            <h2 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-black leading-[1.05] tracking-[-0.025em] text-[#201b17]">
              {COPY.orbit.heading[lang]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3d3126] md:text-[0.98rem]">
              {COPY.orbit.body1[lang]}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#524335]">
              {COPY.orbit.body2[lang]}
            </p>

            {/* Hover readout line */}
            <p className="mt-3 min-h-[1.25rem] text-xs font-bold text-[#c98229]">
              {hoveredCaption ?? ''}
            </p>
          </div>

          {/* 6 Orbiting Vignetted Frames */}
          {ORBIT_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              onMouseEnter={() => {
                hoveredIdxRef.current = idx;
                setHoveredCaption(
                  `${item.locationLabel[lang]}${item.isIllustrative ? ` · ${COPY.gallery.illustrativeTag[lang]}` : ''}`
                );
              }}
              onMouseLeave={() => {
                hoveredIdxRef.current = null;
                setHoveredCaption(null);
              }}
              className="pointer-events-auto absolute left-1/2 top-1/2 w-[158px] cursor-pointer rounded-2xl border-[4px] border-[#fbf6ee] bg-[#201b17] p-1 shadow-[0_22px_40px_-14px_rgba(24,18,12,0.45)] transition-shadow duration-300 hover:shadow-[0_28px_52px_-12px_rgba(24,18,12,0.6)] lg:w-[176px] will-change-transform"
              style={{ opacity: 0 }}
            >
              <div className="photo-vignette aspect-[4/3] w-full overflow-hidden rounded-xl">
                <img
                  src={item.src}
                  alt={item.alt[lang]}
                  className="size-full object-cover"
                  loading="lazy"
                />
              </div>
              <span className="block truncate px-1.5 pt-1.5 pb-0.5 text-center text-[11px] font-bold text-[#fbf6ee]">
                {item.locationLabel[lang]}
              </span>
            </div>
          ))}
        </div>

        {/* Mobile Friendly Layout (<768px): Centered Card + 3D Medallion + Embla Swipe Carousel */}
        <div className="flex flex-col gap-7 md:hidden">
          <div className="rounded-[1.75rem] border border-[#d5c5ad] bg-[#fbf6ee] p-5 text-center shadow-[var(--shadow-lodge-md)]">
            <LodgeMedallion3D
              className="mx-auto mb-3 size-24"
              label={isRtl ? 'מדליון באולינג תלת-ממדי של GO.Land' : 'GO.Land 3D wooden bowling pin medallion'}
            />
            <OliveSprig className="mx-auto mb-2 h-4 w-12" />
            <h2 className="font-display text-[1.9rem] font-black leading-[1.06] text-[#201b17]">
              {COPY.orbit.heading[lang]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3d3126]">
              {COPY.orbit.body1[lang]}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#524335]">
              {COPY.orbit.body2[lang]}
            </p>
          </div>

          <div>
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex gap-3">
                {ORBIT_ITEMS.map((item) => (
                  <div
                    key={item.id}
                    className="timber-frame-light min-w-[78%] shrink-0"
                  >
                    <div className="photo-vignette aspect-[4/3] overflow-hidden rounded-[1rem] bg-[#201b17]">
                      <img
                        src={item.src}
                        alt={item.alt[lang]}
                        className="size-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <p className="px-2 pt-2 text-xs font-bold text-[#231c17]">
                      {item.locationLabel[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 flex justify-center gap-2">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label={COPY.gallery.prev[lang]}
                className="mobile-tap-safe inline-flex items-center justify-center rounded-full border border-[#3b281b]/20 bg-[#fbf6ee] px-4 text-[#231c17]"
              >
                {isRtl ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
              </button>
              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label={COPY.gallery.next[lang]}
                className="mobile-tap-safe inline-flex items-center justify-center rounded-full border border-[#3b281b]/20 bg-[#fbf6ee] px-4 text-[#231c17]"
              >
                {isRtl ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Community Numbers Strip with Magic UI NumberTicker */}
        <div className="mt-10 grid grid-cols-2 gap-3 rounded-[1.75rem] border border-[#d5c5ad] bg-[#e8dcc8]/75 p-4 shadow-[var(--shadow-lodge-sm)] md:mt-12 md:grid-cols-4 md:gap-6 md:p-7">
          {stats.map((s) => (
            <div key={s.label.en} className="text-center">
              <p
                dir="ltr"
                className="font-display text-3xl font-black text-[#35502f] tabular-nums md:text-4xl"
              >
                {s.value}
                <span className="text-[#c98229]">{s.suffix}</span>
              </p>
              <p className="mt-1 text-xs font-bold text-[#4f4033] md:text-sm">
                {s.label[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
