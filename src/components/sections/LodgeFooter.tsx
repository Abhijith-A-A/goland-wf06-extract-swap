import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { toast } from 'sonner';
import { Accessibility, Mail, MapPin, Phone } from 'lucide-react';
import {
  COPY,
  NAV_MAIN,
  NAV_SECONDARY,
  SITE_META,
  type Lang,
} from '@/data/siteConfig';
import { GolandBadge, OliveSprig } from '@/components/brand/LodgeOrnaments';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface LodgeFooterProps {
  lang: Lang;
  onNavigate: (id: string) => void;
  accessibilityOpen: boolean;
  onSetAccessibilityOpen: (open: boolean) => void;
}

/**
 * Scrubbed-Reveal Basalt Footer — extracted mechanic from Workflow #6 SOTD teardown!
 * Content glides smoothly down into rest as the footer enters viewport (static in reduced motion).
 */
export function LodgeFooter({
  lang,
  onNavigate,
  accessibilityOpen,
  onSetAccessibilityOpen,
}: LodgeFooterProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const isRtl = lang === 'he';
  const [quickEmail, setQuickEmail] = useState('');

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end'],
  });
  const revealY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-44, 0]);

  const handleQuickClub = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickEmail.trim()) return;
    toast.success(
      isRtl
        ? 'נרשמתם לרשימת הפתיחה ומועדון ימי ההולדת!'
        : 'Added to the Summer 2028 opening & Birthday Club list!'
    );
    setQuickEmail('');
  };

  return (
    <>
      <footer
        ref={ref}
        className="basalt-surface relative overflow-x-clip pb-28 pt-14 text-[#f4ece0] md:pb-14 md:pt-20"
      >
        <motion.div
          style={{ y: revealY }}
          className="mx-auto max-w-[1320px] px-4 will-change-transform md:px-7"
        >
          <div className="grid grid-cols-1 gap-10 border-b border-[#fbf6ee]/14 pb-12 md:grid-cols-12">
            {/* Brand + Secondary Birthday Club Signup (brief asks for signup on home AND footer!) */}
            <div className="md:col-span-5">
              <GolandBadge dark />
              <p className="mt-3 font-script text-xl text-[#e8ae54]">
                {COPY.hero.tagline[lang]}
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#d9cbb7]">
                {SITE_META.openingBanner.badge[lang]} — {SITE_META.address[lang]}
              </p>

              <form onSubmit={handleQuickClub} className="mt-5 flex max-w-sm gap-2">
                <Input
                  type="email"
                  required
                  dir="ltr"
                  value={quickEmail}
                  onChange={(e) => setQuickEmail(e.target.value)}
                  placeholder={isRtl ? 'אימייל למועדון ימי ההולדת' : 'Email for Birthday Club'}
                  aria-label={isRtl ? 'אימייל למועדון ימי ההולדת' : 'Email for Birthday Club'}
                  className="h-11 border-[#fbf6ee]/20 bg-[#2c241e] text-[#fbf6ee] placeholder:text-[#bfb09b]"
                />
                <button
                  type="submit"
                  className="press-detent mobile-tap-safe shrink-0 rounded-full bg-[#e8ae54] px-5 text-xs font-extrabold text-[#1d1610] hover:bg-[#f0bd6b]"
                >
                  {isRtl ? 'הרשמה' : 'Join'}
                </button>
              </form>
            </div>

            {/* Main Menu */}
            <div className="md:col-span-3">
              <h3 className="mb-3 font-display text-sm font-extrabold text-[#e8ae54]">
                {isRtl ? 'ניווט ראשי' : 'Main menu'}
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-1">
                {NAV_MAIN.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="text-sm text-[#e8dcc8] transition-colors hover:text-[#e8ae54]"
                    >
                      {item.label[lang]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Secondary / Community Menu */}
            <div className="md:col-span-2">
              <h3 className="mb-3 font-display text-sm font-extrabold text-[#e8ae54]">
                {isRtl ? 'קהילה' : 'Community'}
              </h3>
              <ul className="flex flex-col gap-2">
                {NAV_SECONDARY.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() =>
                        item.id === 'accessibility'
                          ? onSetAccessibilityOpen(true)
                          : onNavigate(item.id)
                      }
                      className="text-sm text-[#e8dcc8] transition-colors hover:text-[#e8ae54]"
                    >
                      {item.label[lang]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Info */}
            <div className="flex flex-col gap-2.5 md:col-span-2">
              <h3 className="mb-1 font-display text-sm font-extrabold text-[#e8ae54]">
                {isRtl ? 'יצירת קשר' : 'Contact'}
              </h3>
              <a
                href={SITE_META.phoneHref}
                className="inline-flex items-center gap-2 text-sm text-[#e8dcc8] hover:text-[#e8ae54]"
              >
                <Phone className="size-3.5 text-[#e8ae54]" />
                <span dir="ltr">{SITE_META.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-flex items-center gap-2 text-sm text-[#e8dcc8] hover:text-[#e8ae54]"
              >
                <Mail className="size-3.5 text-[#e8ae54]" />
                <span dir="ltr">{SITE_META.email}</span>
              </a>
              <p className="inline-flex items-start gap-2 text-sm text-[#d9cbb7]">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#e8ae54]" />
                <span>{SITE_META.address[lang]}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 text-xs font-bold text-[#c9b79c]">
                {SITE_META.socials.map((s) => (
                  <a key={s.platform} href={s.href} target="_blank" rel="noreferrer" dir="ltr" className="hover:text-[#e8ae54]">
                    {s.platform}: {s.handle}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col items-center justify-between gap-3 text-center text-xs text-[#c9b79c] md:flex-row md:text-start">
            <div className="flex items-center gap-2.5">
              <OliveSprig tone="light" className="h-4 w-12 opacity-60" />
              <span>
                © {new Date().getFullYear()} <span dir="ltr">GO.Land</span> — {COPY.prices.shabbatNote[lang]}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onSetAccessibilityOpen(true)}
              className="inline-flex items-center gap-1.5 font-bold text-[#e8ae54] underline-offset-4 hover:underline"
            >
              <Accessibility className="size-3.5" />
              <span>{COPY.accessibility.title[lang]}</span>
            </button>
          </div>
          {lang === 'he' && (
            <p className="mt-3 text-center text-[11px] text-[#b4a48f]">
              {COPY.langNoteHe.he}
            </p>
          )}
        </motion.div>
      </footer>

      {/* Dedicated Accessibility Statement Dialog with visible placeholder */}
      <Dialog open={accessibilityOpen} onOpenChange={onSetAccessibilityOpen}>
        <DialogContent className="border-[#cbb99e] bg-[#fbf6ee] text-[#231c17] sm:max-w-[520px]">
          <DialogHeader className="text-start">
            <DialogTitle className="flex items-center gap-2 font-display text-2xl font-black text-[#201b17]">
              <Accessibility className="size-5 text-[#35502f]" />
              {COPY.accessibility.title[lang]}
            </DialogTitle>
            <DialogDescription className="text-sm leading-relaxed text-[#4f4033]">
              {COPY.accessibility.body1[lang]}
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-2xl border border-[#c98229]/45 bg-[#f4ece0] p-4 text-sm">
            <p className="font-bold text-[#231c17]">
              {COPY.accessibility.coordinatorLabel[lang]}
            </p>
            <p
              dir="ltr"
              className="mt-1 inline-block rounded-lg bg-[#201b17] px-3 py-1.5 font-mono text-xs font-bold text-[#e8ae54]"
            >
              {SITE_META.accessibilityCoordinatorPlaceholder}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
