import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { CalendarDays, MapPin, Sparkles, ArrowDown } from 'lucide-react';
import { COPY, MEDIA, SITE_META, type Lang } from '@/data/siteConfig';
import { ShimmerButton } from '@/components/ui/shimmer-button';
import { BrushDivider, OliveSprig } from '@/components/brand/LodgeOrnaments';
import { Badge } from '@/components/ui/badge';

interface HeroStageProps {
  lang: Lang;
  onNavigate: (id: string) => void;
}

/**
 * Editorial Opening Stage — inspired by Workflow #6 SOTD hero cadence.
 * Uses creative non-background frames: a generous timber-and-basalt rounded
 * window showcasing the Golan hills at golden hour, flanked by two subtle
 * parallax-drifting circular venue preview frames (uploaded photos).
 */
export function HeroStage({ lang, onNavigate }: HeroStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const isRtl = lang === 'he';

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -34]);
  const mainFrameScale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1, 1.045]);
  const floatLeftY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -56]);
  const floatRightY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 38]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#f4ece0] pt-[74px] md:pt-[84px]"
    >
      {/* Subtle warm hearth ambient radial — pure CSS, zero heavy canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_75%_65%_at_50%_18%,rgba(232,174,84,0.22),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1360px] px-4 pb-10 md:px-7 md:pb-16">
        {/* Opening Summer 2028 clickable banner (from brief!) */}
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="mb-5 flex justify-center md:mb-7"
        >
          <button
            type="button"
            onClick={() => onNavigate('club')}
            className="press-detent group inline-flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-[#c98229]/45 bg-[#201b17] px-4 py-2 text-center text-xs font-semibold text-[#fbf6ee] shadow-[var(--shadow-lodge-sm)] md:px-5 md:text-sm"
          >
            <Sparkles className="size-3.5 shrink-0 text-[#e8ae54]" />
            <span>{SITE_META.openingBanner.title[lang]}</span>
            <span className="rounded-full bg-[#c98229] px-2 py-0.5 text-[11px] font-extrabold text-[#1d1610] transition-transform duration-200 group-hover:scale-105">
              {isRtl ? 'הרשמה' : 'Join'}
            </span>
          </button>
        </motion.div>

        {/* Monumental Typographic Opening (visible immediately for instant LCP!) */}
        <motion.div
          style={{ y: headlineY }}
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          <div className="mb-2 flex items-center gap-3 md:mb-3">
            <OliveSprig className="hidden h-5 w-14 sm:block" />
            <p className="font-script text-xl font-semibold text-[#6b4423] sm:text-2xl md:text-[1.9rem]">
              {COPY.hero.tagline[lang]}
            </p>
            <OliveSprig flip className="hidden h-5 w-14 sm:block" />
          </div>

          <h1
            dir="ltr"
            className="font-display text-[clamp(3.3rem,9.8vw,6.2rem)] font-black leading-[0.88] tracking-[-0.04em] text-[#201b17]"
          >
            GO<span className="text-[#c98229]">.</span>Land
          </h1>

          <p className="mt-3 max-w-2xl text-[0.98rem] font-medium leading-relaxed text-[#3f3328] md:mt-3.5 md:text-[1.1rem]">
            {COPY.hero.sub[lang]}
          </p>

          {/* Primary Calls to Action */}
          <div className="mt-5 flex w-full flex-col items-stretch justify-center gap-2.5 sm:w-auto sm:flex-row sm:items-center md:mt-5">
            <ShimmerButton
              onClick={() => onNavigate('parties')}
              background="#35502f"
              shimmerColor="#e8ae54"
              borderRadius="9999px"
              className="mobile-tap-safe press-detent h-12 px-7 text-sm font-extrabold text-[#fbf6ee] shadow-[0_14px_28px_-10px_rgba(32,27,23,0.45)] md:text-base"
            >
              <CalendarDays className="me-2 size-4 text-[#e8ae54]" />
              {COPY.hero.ctaPrimary[lang]}
            </ShimmerButton>

            <button
              type="button"
              onClick={() => onNavigate('groups')}
              className="mobile-tap-safe press-detent inline-flex h-12 items-center justify-center rounded-full border-2 border-[#3b281b]/25 bg-[#fbf6ee] px-6 text-sm font-extrabold text-[#231c17] shadow-[var(--shadow-lodge-sm)] hover:bg-[#e8dcc8] md:text-base"
            >
              {COPY.hero.ctaSecondary[lang]}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('prices')}
              className="mobile-tap-safe press-detent inline-flex h-12 items-center justify-center gap-1.5 rounded-full px-5 text-sm font-bold text-[#35502f] underline-offset-4 hover:underline md:text-base"
            >
              <span>{COPY.hero.ctaTertiary[lang]}</span>
              <ArrowDown className="size-4" />
            </button>
          </div>
        </motion.div>

        {/* Sculpted Non-Background Visual Stage (rounded timber-basalt frame + 2 parallax circular inserts) */}
        <div className="relative mx-auto mt-6 max-w-[1060px] md:mt-7">
          {/* Decorative circular uploaded venue frame 1 — Bowling */}
          <motion.button
            type="button"
            onClick={() => onNavigate('pillars')}
            style={{ y: floatLeftY }}
            className="group absolute -top-9 z-20 hidden size-36 cursor-pointer rounded-full border-[5px] border-[#fbf6ee] bg-[#201b17] shadow-[0_22px_40px_-14px_rgba(24,18,12,0.52)] transition-transform duration-300 hover:scale-105 lg:block lg:size-44 -start-6"
            aria-label={MEDIA.bowlingLodge.caption[lang]}
          >
            <img
              src={MEDIA.bowlingLodge.src}
              alt={MEDIA.bowlingLodge.alt[lang]}
              className="size-full rounded-full object-cover"
            />
            <span className="absolute inset-x-3 -bottom-2 rounded-full bg-[#35502f] px-2 py-0.5 text-center text-[11px] font-bold text-[#fbf6ee] shadow">
              {isRtl ? '10 מסלולים' : '10 Lanes'}
            </span>
          </motion.button>

          {/* Decorative circular uploaded venue frame 2 — Laser Tag */}
          <motion.button
            type="button"
            onClick={() => onNavigate('pillars')}
            style={{ y: floatRightY }}
            className="group absolute -bottom-8 z-20 hidden size-36 cursor-pointer rounded-full border-[5px] border-[#fbf6ee] bg-[#201b17] shadow-[0_22px_40px_-14px_rgba(24,18,12,0.52)] transition-transform duration-300 hover:scale-105 lg:block lg:size-44 -end-6"
            aria-label={MEDIA.laserWestern.caption[lang]}
          >
            <img
              src={MEDIA.laserWestern.src}
              alt={MEDIA.laserWestern.alt[lang]}
              className="size-full rounded-full object-cover"
            />
            <span className="absolute inset-x-2 -bottom-2 rounded-full bg-[#c98229] px-2 py-0.5 text-center text-[11px] font-extrabold text-[#1d1610] shadow">
              {isRtl ? 'לייזר טאג' : 'Laser Tag'}
            </span>
          </motion.button>

          {/* Main framed panoramic Golan golden-hour window */}
          <div className="timber-frame">
            <div className="photo-vignette relative aspect-[16/10] w-full overflow-hidden rounded-[1.05rem] bg-[#201b17] md:aspect-[21/9]">
              <motion.img
                style={{ scale: mainFrameScale }}
                src={MEDIA.golanGoldenHour.src}
                alt={MEDIA.golanGoldenHour.alt[lang]}
                className="size-full object-cover object-center will-change-transform"
              />
              {/* Honest illustrative preview badge — top corner clear of mobile WhatsApp bubble */}
              <Badge
                variant="secondary"
                className="absolute top-3 end-3 z-20 border border-[#fbf6ee]/25 bg-[#201b17]/75 text-[11px] font-semibold text-[#f4ece0] backdrop-blur-sm"
              >
                {COPY.gallery.illustrativeTag[lang]}
              </Badge>
              {/* Bottom warm vignette strip with location */}
              <div className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-2 bg-gradient-to-t from-[#19130f]/82 via-[#19130f]/35 to-transparent p-4 md:p-6">
                <div className="flex items-center gap-2 text-[#fbf6ee]">
                  <MapPin className="size-4 text-[#e8ae54]" />
                  <span className="text-sm font-bold md:text-base">
                    {SITE_META.address[lang]}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile mini trio of framed venue thumbnails beneath main window */}
          <div className="mt-4 grid grid-cols-3 gap-2.5 lg:hidden">
            {[
              { item: MEDIA.bowlingLodge, label: isRtl ? 'באולינג' : 'Bowling' },
              { item: MEDIA.vrLodge, label: isRtl ? 'VR' : 'VR Arena' },
              { item: MEDIA.laserWestern, label: isRtl ? 'לייזר טאג' : 'Laser Tag' },
            ].map(({ item, label }) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('pillars')}
                className="press-detent overflow-hidden rounded-2xl border border-[#3b281b]/18 bg-[#fbf6ee] p-1 shadow-sm"
              >
                <div className="photo-vignette aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#201b17]">
                  <img
                    src={item.src}
                    alt={item.alt[lang]}
                    className="size-full object-cover"
                  />
                </div>
                <span className="block py-1 text-center text-[11px] font-extrabold text-[#231c17]">
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <BrushDivider topColor="#f4ece0" bottomColor="#e8dcc8" />
    </section>
  );
}
