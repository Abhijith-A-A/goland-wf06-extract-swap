import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  MapPin,
  MessageCircle,
  Phone,
  X,
  ArrowUpRight,
  ArrowUpLeft,
  Sparkles,
} from 'lucide-react';
import {
  ACTIVITY_PILLARS,
  COPY,
  NAV_MAIN,
  NAV_SECONDARY,
  SITE_META,
  type Lang,
} from '@/data/siteConfig';
import { GolandBadge, OliveSprig } from '@/components/brand/LodgeOrnaments';
import { cn } from '@/lib/utils';

interface CornerBloomMenuProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onNavigate: (sectionId: string) => void;
  onOpenAccessibility: () => void;
}

/**
 * Corner-Bloom Navigation Panel — rebuilt clean-room from Workflow #6 SOTD teardown.
 * Opens from the trigger corner (top-right in RTL Hebrew, top-left in LTR English)
 * in 0.70s, staggers cards & links out of a soft blur, and closes 1.25× faster (0.56s).
 */
export function CornerBloomMenu({
  open,
  onClose,
  lang,
  onNavigate,
  onOpenAccessibility,
}: CornerBloomMenuProps) {
  const reduced = useReducedMotion();
  const isRtl = lang === 'he';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleLink = (id: string) => {
    onClose();
    if (id === 'accessibility') {
      window.setTimeout(onOpenAccessibility, 140);
      return;
    }
    window.setTimeout(() => onNavigate(id), 160);
  };

  const panelOrigin = isRtl ? 'top right' : 'top left';
  const hiddenClip = isRtl
    ? 'inset(0% 0% 100% 100% round 28px)'
    : 'inset(0% 100% 100% 0% round 28px)';
  const shownClip = 'inset(0% 0% 0% 0% round 0px)';

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label={isRtl ? 'תפריט הניווט של GO.Land' : 'GO.Land Navigation Menu'}
        >
          {/* Dim warm espresso veil */}
          <motion.button
            type="button"
            aria-label={COPY.navCloseBtn[lang]}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduced ? 0.16 : 0.48,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="absolute inset-0 cursor-pointer bg-[#14100d]/62 backdrop-blur-[3px]"
          />

          {/* Growing corner panel */}
          <motion.aside
            initial={
              reduced
                ? { opacity: 0 }
                : {
                    clipPath: hiddenClip,
                    opacity: 0.96,
                  }
            }
            animate={
              reduced
                ? { opacity: 1 }
                : {
                    clipPath: shownClip,
                    opacity: 1,
                  }
            }
            exit={
              reduced
                ? { opacity: 0 }
                : {
                    clipPath: hiddenClip,
                    opacity: 0.94,
                  }
            }
            transition={{
              duration: reduced ? 0.18 : open ? 0.64 : 0.5,
              ease: [0.77, 0, 0.175, 1],
            }}
            style={{ transformOrigin: panelOrigin }}
            className={cn(
              'fixed top-0 bottom-0 z-10 flex w-full max-w-[920px] flex-col overflow-y-auto bg-[#f4ece0] text-[#231c17] shadow-[0_32px_90px_-12px_rgba(16,11,8,0.55)]',
              isRtl ? 'right-0 md:rounded-bl-[2rem]' : 'left-0 md:rounded-br-[2rem]'
            )}
          >
            {/* Panel header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#d5c5ad] bg-[#f4ece0]/95 px-5 py-4 backdrop-blur-sm md:px-9">
              <GolandBadge compact />
              <button
                type="button"
                onClick={onClose}
                className="press-detent mobile-tap-safe inline-flex items-center gap-2 rounded-full border border-[#3b281b]/20 bg-[#fbf6ee] px-4 py-2 text-sm font-semibold text-[#231c17] shadow-sm hover:bg-[#e8dcc8]"
              >
                <span>{COPY.navCloseBtn[lang]}</span>
                <X className="size-4" />
              </button>
            </div>

            {/* Inner 2-column SOTD architecture: Visual venue cards + Primary/Secondary links */}
            <div className="grid flex-1 grid-cols-1 gap-8 px-5 py-7 md:grid-cols-12 md:gap-10 md:px-9 md:py-9">
              {/* Large Primary + Secondary Links */}
              <div className="flex flex-col justify-between gap-7 md:col-span-6">
                <div>
                  <p className="mb-3 font-script text-base text-[#6b4423]">
                    {COPY.hero.tagline[lang]}
                  </p>
                  <nav aria-label="Main navigation" className="flex flex-col gap-1">
                    {NAV_MAIN.map((item, idx) => (
                      <motion.button
                        key={item.id}
                        type="button"
                        onClick={() => handleLink(item.id)}
                        initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: reduced ? 0 : 0.18 + idx * 0.038,
                          duration: 0.34,
                          ease: [0.23, 1, 0.32, 1],
                        }}
                        className="group flex items-center justify-between rounded-xl px-2 py-2.5 text-start font-display text-[1.45rem] font-extrabold leading-tight tracking-[-0.02em] text-[#231c17] transition-colors hover:bg-[#e8dcc8]/75 hover:text-[#35502f] md:text-[1.75rem]"
                      >
                        <span className="transition-transform duration-200 ease-out group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                          {item.label[lang]}
                        </span>
                        <ArrowIcon className="size-5 opacity-35 transition-[transform,opacity] duration-200 group-hover:opacity-90" />
                      </motion.button>
                    ))}
                  </nav>
                </div>

                <div className="border-t border-[#d5c5ad] pt-5">
                  <div className="mb-3 flex items-center gap-2">
                    <OliveSprig className="h-4 w-12" />
                    <span className="text-xs font-semibold tracking-wide text-[#5c4d40]">
                      {isRtl ? 'קהילה ומידע שימושי' : 'Community & Info'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {NAV_SECONDARY.map((item, idx) => (
                      <motion.button
                        key={item.id}
                        type="button"
                        onClick={() => handleLink(item.id)}
                        initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: reduced ? 0 : 0.42 + idx * 0.04,
                          duration: 0.28,
                          ease: [0.23, 1, 0.32, 1],
                        }}
                        className="mobile-tap-safe inline-flex items-center text-sm font-semibold text-[#4a3b2f] underline-offset-4 hover:text-[#35502f] hover:underline"
                      >
                        {item.label[lang]}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Featured Venue Quick-Jump Cards */}
              <div className="flex flex-col gap-4 md:col-span-6">
                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#35502f] px-3.5 py-1.5 text-xs font-bold text-[#fbf6ee] shadow-sm">
                  <Sparkles className="size-3.5 text-[#e8ae54]" />
                  <span>{SITE_META.openingBanner.badge[lang]}</span>
                </div>

                <div className="grid grid-cols-2 items-start gap-3.5">
                  {ACTIVITY_PILLARS.map((pillar, idx) => (
                    <motion.button
                      key={pillar.id}
                      type="button"
                      onClick={() => handleLink(pillar.id)}
                      initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        delay: reduced ? 0 : 0.2 + idx * 0.07,
                        duration: 0.42,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      className="press-detent group relative flex flex-col overflow-hidden rounded-2xl border border-[#3b281b]/15 bg-[#fbf6ee] p-2 text-start shadow-[var(--shadow-lodge-sm)]"
                    >
                      <div className="photo-vignette h-32 w-full shrink-0 overflow-hidden rounded-xl bg-[#201b17]">
                        <img
                          src={pillar.image.src}
                          alt={pillar.image.alt[lang]}
                          className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex flex-col gap-0.5 px-1.5 pt-2.5 pb-1">
                        <span className="font-display text-sm font-extrabold text-[#231c17]">
                          {pillar.title[lang]}
                        </span>
                        <span className="text-[11px] font-medium text-[#5c4d40] tabular-nums">
                          {pillar.priceTag[lang]}
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Quick contact strip inside menu */}
                <div className="mt-auto grid grid-cols-1 gap-2 rounded-2xl border border-[#d5c5ad] bg-[#e8dcc8]/65 p-3.5 sm:grid-cols-3">
                  <a
                    href={SITE_META.phoneHref}
                    className="mobile-tap-safe press-detent flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#fbf6ee] px-2.5 py-2.5 text-[11px] font-bold text-[#231c17] shadow-sm sm:text-xs"
                  >
                    <Phone className="size-4 text-[#35502f]" />
                    <span dir="ltr">{SITE_META.phoneDisplay}</span>
                  </a>
                  <a
                    href={SITE_META.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mobile-tap-safe press-detent flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3 py-2.5 text-xs font-bold text-[#0b2e16] shadow-sm"
                  >
                    <MessageCircle className="size-4" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={SITE_META.wazeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mobile-tap-safe press-detent flex items-center justify-center gap-2 rounded-xl bg-[#35502f] px-3 py-2.5 text-xs font-bold text-[#fbf6ee] shadow-sm"
                  >
                    <MapPin className="size-4 text-[#e8ae54]" />
                    <span>{isRtl ? 'ניווט Waze' : 'Open Waze'}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
