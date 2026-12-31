import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Crosshair,
  Headset,
  UtensilsCrossed,
  Disc3,
} from 'lucide-react';
import {
  ACTIVITY_PILLARS,
  COPY,
  type ActivityPillar,
  type Lang,
} from '@/data/siteConfig';
import { MagicCard } from '@/components/ui/magic-card';
import { BorderBeam } from '@/components/ui/border-beam';
import { Badge } from '@/components/ui/badge';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { BrushDivider, OliveSprig } from '@/components/brand/LodgeOrnaments';
import { cn } from '@/lib/utils';

interface ActivityPillarsProps {
  lang: Lang;
  onNavigate: (id: string) => void;
  onOpenBooking: (preset: 'birthday' | 'barmitzvah' | 'corporate' | 'vr' | 'lasertag') => void;
}

const PILLAR_ICONS = {
  bowling: Disc3,
  vr: Headset,
  lasertag: Crosshair,
  food: UtensilsCrossed,
} as const;

/**
 * 4 Sticky Overlapping Experience Cards (rebuilt from Workflow #6 SOTD stack pattern).
 * VR & Laser Tag neon blue/violet/green glow strictly INSIDE their framed photo windows!
 */
export function ActivityPillars({
  lang,
  onNavigate,
  onOpenBooking,
}: ActivityPillarsProps) {
  const [selected, setSelected] = useState<ActivityPillar | null>(null);
  const reduced = useReducedMotion();
  const isRtl = lang === 'he';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const handleAction = (
    pillarId: ActivityPillar['id'],
    action: ActivityPillar['ctas'][number]['action']
  ) => {
    setSelected(null);
    if (action === 'prices') return onNavigate('prices');
    if (action === 'menu') return onNavigate('prices-menu');
    if (action === 'contact') return onNavigate('contact');
    if (action === 'party') return onOpenBooking('birthday');
    if (pillarId === 'vr') return onOpenBooking('vr');
    if (pillarId === 'lasertag') return onOpenBooking('lasertag');
    onOpenBooking('birthday');
  };

  return (
    <section id="pillars" className="relative bg-[#e8dcc8] pb-0 pt-6">
      <div className="mx-auto max-w-[1320px] px-4 md:px-7">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:mb-14 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-2 flex items-center gap-2.5">
              <OliveSprig className="h-5 w-14" />
              <span className="font-script text-lg text-[#6b4423]">
                {isRtl ? 'האטרקציות שלנו' : 'All under one roof'}
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.15rem,5vw,3.75rem)] font-black leading-[1.02] tracking-[-0.025em] text-[#201b17]">
              {COPY.pillars.heading[lang]}
            </h2>
          </div>
          <p className="max-w-md text-base font-medium leading-relaxed text-[#4f4033]">
            {COPY.pillars.introLine[lang]}
          </p>
        </div>

        {/* Sticky Overlapping Card Stack (uses overflow: clip discipline!) */}
        <div className="relative flex flex-col gap-7 md:gap-10">
          {ACTIVITY_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[pillar.id];
            const isDarkFrame =
              pillar.accentKind === 'vr' || pillar.accentKind === 'lasertag';
            const beamColors =
              pillar.accentKind === 'vr'
                ? { from: '#4a9be8', to: '#7b5ad6' }
                : { from: '#38c86a', to: '#e8ae54' };

            return (
              <motion.article
                id={pillar.id}
                key={pillar.id}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: 0.52,
                  ease: [0.23, 1, 0.32, 1],
                }}
                style={{
                  top: `calc(86px + ${index * 18}px)`,
                }}
                className="scroll-mt-24 md:sticky"
              >
                <MagicCard
                  surfaceClassName={isDarkFrame ? 'basalt-surface' : 'bg-[#fbf6ee]'}
                  gradientColor={isDarkFrame ? 'rgba(201,130,41,0.14)' : 'rgba(53,80,47,0.09)'}
                  gradientFrom={isDarkFrame ? '#c98229' : '#35502f'}
                  gradientTo="#e8ae54"
                  className={cn(
                    'overflow-clip rounded-[1.85rem] border p-4 shadow-[var(--shadow-lodge-lg)] md:p-7',
                    isDarkFrame
                      ? 'border-[#e8ae54]/35 text-[#fbf6ee]'
                      : 'border-[#3b281b]/16 text-[#231c17]'
                  )}
                >
                  <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-9">
                    {/* Media Window (neon accents live ONLY inside this inner frame!) */}
                    <div
                      className={cn(
                        'relative md:col-span-6',
                        index % 2 === 1 && 'md:order-2'
                      )}
                    >
                      <div
                        className={cn(
                          'photo-vignette relative aspect-[16/11] w-full overflow-hidden rounded-[1.35rem] bg-[#181310] shadow-inner',
                          isDarkFrame
                            ? 'ring-2 ring-[#4a9be8]/35'
                            : 'ring-1 ring-[#3b281b]/15'
                        )}
                      >
                        <img
                          src={pillar.image.src}
                          alt={pillar.image.alt[lang]}
                          className="size-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                          loading="lazy"
                        />
                        {isDarkFrame && !reduced && (
                          <BorderBeam
                            size={160}
                            duration={9}
                            colorFrom={beamColors.from}
                            colorTo={beamColors.to}
                            borderWidth={2.5}
                          />
                        )}
                        {pillar.image.isIllustrative && (
                          <span className="absolute bottom-3 start-3 z-10 rounded-full bg-[#201b17]/78 px-2.5 py-1 text-[11px] font-semibold text-[#f4ece0] backdrop-blur-sm">
                            {COPY.gallery.illustrativeTag[lang]}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Content Column */}
                    <div
                      className={cn(
                        'flex flex-col gap-4 md:col-span-6',
                        index % 2 === 1 && 'md:order-1'
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={cn(
                            'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-extrabold',
                            isDarkFrame
                              ? 'bg-[#e8ae54]/18 text-[#e8ae54] ring-1 ring-[#e8ae54]/35'
                              : 'bg-[#35502f]/12 text-[#35502f]'
                          )}
                        >
                          <Icon className="size-3.5" />
                          <span>{pillar.title[lang]}</span>
                        </span>
                        <span
                          className={cn(
                            'text-sm font-extrabold tabular-nums',
                            isDarkFrame ? 'text-[#f4ece0]' : 'text-[#6b4423]'
                          )}
                        >
                          {pillar.priceTag[lang]}
                        </span>
                      </div>

                      <h3 className="font-display text-[clamp(1.6rem,3.3vw,2.45rem)] font-black leading-[1.08] tracking-[-0.02em]">
                        {pillar.headline[lang]}
                      </h3>

                      <p
                        className={cn(
                          'text-base leading-relaxed',
                          isDarkFrame ? 'text-[#e5dac9]' : 'text-[#4f4033]'
                        )}
                      >
                        {pillar.fullDesc[lang]}
                      </p>

                      {/* Key Specs Row */}
                      <dl className="grid grid-cols-1 gap-2.5 border-y border-current/12 py-3.5 sm:grid-cols-3">
                        {pillar.specs.map((spec) => (
                          <div key={spec.label.en}>
                            <dt
                              className={cn(
                                'text-[11px] font-semibold',
                                isDarkFrame ? 'text-[#c9b79c]' : 'text-[#6c5a4a]'
                              )}
                            >
                              {spec.label[lang]}
                            </dt>
                            <dd className="mt-0.5 font-display text-sm font-extrabold md:text-base">
                              <span className="inline-block whitespace-nowrap">
                                {spec.value[lang]}
                              </span>
                            </dd>
                          </div>
                        ))}
                      </dl>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => setSelected(pillar)}
                          className={cn(
                            'press-detent mobile-tap-safe inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-extrabold shadow-sm',
                            isDarkFrame
                              ? 'bg-[#e8ae54] text-[#1d1610] hover:bg-[#f0bd6b]'
                              : 'bg-[#35502f] text-[#fbf6ee] hover:bg-[#416039]'
                          )}
                        >
                          <span>{COPY.pillars.detailsBtn[lang]}</span>
                          <ArrowIcon className="size-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleAction(pillar.id, pillar.ctas[0].action)
                          }
                          className={cn(
                            'press-detent mobile-tap-safe inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-bold',
                            isDarkFrame
                              ? 'border-[#e8dcc8]/30 bg-transparent text-[#fbf6ee] hover:bg-[#fbf6ee]/10'
                              : 'border-[#3b281b]/25 bg-[#f4ece0] text-[#231c17] hover:bg-[#e8dcc8]'
                          )}
                        >
                          {pillar.ctas[0].label[lang]}
                        </button>
                      </div>
                    </div>
                  </div>
                </MagicCard>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* shadcn Sheet Deep-Dive Drawer */}
      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent
          side={isRtl ? 'left' : 'right'}
          className="w-full overflow-y-auto border-[#d5c5ad] bg-[#f4ece0] text-[#231c17] sm:max-w-[520px]"
        >
          {selected && (
            <>
              <SheetHeader className="text-start">
                <div className="mb-1 flex items-center gap-2">
                  <Badge className="bg-[#35502f] text-[#fbf6ee]">
                    {selected.title[lang]}
                  </Badge>
                  <span className="text-xs font-bold text-[#6b4423] tabular-nums">
                    {selected.priceTag[lang]}
                  </span>
                </div>
                <SheetTitle className="font-display text-2xl font-black text-[#201b17]">
                  {selected.headline[lang]}
                </SheetTitle>
                <SheetDescription className="text-sm leading-relaxed text-[#4f4033]">
                  {selected.fullDesc[lang]}
                </SheetDescription>
              </SheetHeader>

              <div className="mt-5 flex flex-col gap-5">
                {/* Dual photo strip */}
                <div className="grid grid-cols-2 gap-2.5">
                  {[selected.image, selected.secondaryImage]
                    .filter(Boolean)
                    .map((img) => (
                      <div
                        key={img!.id}
                        className="photo-vignette aspect-[4/3] overflow-hidden rounded-2xl border border-[#3b281b]/15 bg-[#201b17]"
                      >
                        <img
                          src={img!.src}
                          alt={img!.alt[lang]}
                          className="size-full object-cover"
                        />
                      </div>
                    ))}
                </div>

                {/* Highlights list */}
                <div className="flex flex-col gap-3">
                  {selected.highlights.map((h) => (
                    <div
                      key={h.title.en}
                      className="rounded-2xl border border-[#d5c5ad] bg-[#fbf6ee] p-4 shadow-sm"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#35502f]" />
                        <div>
                          <h4 className="font-display text-base font-extrabold text-[#201b17]">
                            {h.title[lang]}
                          </h4>
                          <p className="mt-1 text-sm leading-relaxed text-[#4f4033]">
                            {h.detail[lang]}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Sheet CTAs */}
                <div className="flex flex-wrap gap-2.5 pb-6">
                  {selected.ctas.map((cta, i) => (
                    <button
                      key={cta.label.en}
                      type="button"
                      onClick={() => handleAction(selected.id, cta.action)}
                      className={cn(
                        'press-detent mobile-tap-safe inline-flex items-center rounded-full px-5 py-2.5 text-sm font-extrabold',
                        i === 0
                          ? 'bg-[#c98229] text-[#1d1610] hover:bg-[#d89135]'
                          : 'border border-[#3b281b]/25 bg-[#fbf6ee] text-[#231c17] hover:bg-[#e8dcc8]'
                      )}
                    >
                      {cta.label[lang]}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <BrushDivider topColor="#e8dcc8" bottomColor="#201b17" className="mt-16 md:mt-24 -mb-px" />
    </section>
  );
}
