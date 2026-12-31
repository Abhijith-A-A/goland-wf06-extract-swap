import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Flame, ShieldCheck, Users } from 'lucide-react';
import { COPY, MEDIA, type Lang } from '@/data/siteConfig';
import { BlurFade } from '@/components/ui/blur-fade';
import { OliveSprig } from '@/components/brand/LodgeOrnaments';

export function NarrativeIntro({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const isRtl = lang === 'he';

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const frameOneY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [24, -24]);
  const frameTwoY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-16, 30]);

  return (
    <section ref={ref} className="relative bg-[#e8dcc8] py-16 md:py-24">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-4 md:grid-cols-12 md:gap-10 md:px-7">
        {/* Neighborly Narrative Column */}
        <div className="md:col-span-5">
          <BlurFade inView>
            <div className="mb-4 flex items-center gap-2.5">
              <OliveSprig className="h-5 w-14" />
              <span className="text-xs font-extrabold tracking-wide text-[#6b4423]">
                {isRtl ? 'קצרין · רמת הגולן' : 'Katzrin · Golan Heights'}
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.1rem,4.8vw,3.4rem)] font-black leading-[1.03] tracking-[-0.025em] text-[#201b17]">
              {COPY.intro.heading[lang]}
            </h2>
            <p className="mt-5 text-base font-medium leading-relaxed text-[#3d3126] md:text-lg">
              {COPY.intro.p1[lang]}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#4f4033] md:text-[1.06rem]">
              {COPY.intro.p2[lang]}
            </p>

            {/* Grounded quick facts strip (not floating badges, anchored tactile list) */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#c9b79c] pt-6 sm:grid-cols-3 md:grid-cols-1 xl:grid-cols-3">
              {[
                {
                  icon: Users,
                  title: isRtl ? 'לכל גיל' : 'Every age',
                  sub: isRtl ? 'ילדים, הורים וסבים' : 'Kids to grandparents',
                },
                {
                  icon: ShieldCheck,
                  title: isRtl ? 'כשר גלאט' : 'Glatt kosher',
                  sub: isRtl ? 'מועצה דתית גולן' : 'Moatza Datit Golan',
                },
                {
                  icon: Flame,
                  title: isRtl ? 'קרוב לבית' : 'Right here',
                  sub: isRtl ? 'בלי לנסוע לטבריה' : 'Skip the Tiberias drive',
                },
              ].map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.title}
                    className="flex items-start gap-3 rounded-2xl bg-[#fbf6ee]/80 p-3.5 shadow-[var(--shadow-lodge-sm)]"
                  >
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#35502f] text-[#e8ae54]">
                      <Icon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-extrabold text-[#201b17]">
                        {fact.title}
                      </p>
                      <p className="text-xs text-[#5c4d40]">{fact.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </BlurFade>
        </div>

        {/* Staggered Dual-Frame Diptych (extracted SOTD asymmetric pattern!) */}
        <div className="relative grid grid-cols-12 items-start gap-4 md:col-span-7 md:gap-6">
          <motion.figure
            style={{ y: frameOneY }}
            className="timber-frame-light col-span-7 rotate-[-1.6deg] will-change-transform md:mt-0"
          >
            <div className="photo-vignette aspect-[4/5] w-full overflow-hidden rounded-[1.05rem] bg-[#201b17] sm:aspect-[4/3] md:aspect-[4/5]">
              <img
                src={MEDIA.partyLoft.src}
                alt={MEDIA.partyLoft.alt[lang]}
                className="size-full object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="px-2.5 pt-2.5 pb-1 text-xs font-semibold text-[#4a3b2f]">
              {MEDIA.partyLoft.locationLabel[lang]}
            </figcaption>
          </motion.figure>

          <motion.figure
            style={{ y: frameTwoY }}
            className="timber-frame col-span-5 mt-10 rotate-[2deg] will-change-transform md:mt-20"
          >
            <div className="photo-vignette aspect-[3/4] w-full overflow-hidden rounded-[1.05rem] bg-[#201b17]">
              <img
                src={MEDIA.laserEntrance.src}
                alt={MEDIA.laserEntrance.alt[lang]}
                className="size-full object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="px-2 pt-2.5 pb-0.5 text-xs font-semibold text-[#e8dcc8]">
              {MEDIA.laserEntrance.locationLabel[lang]}
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
