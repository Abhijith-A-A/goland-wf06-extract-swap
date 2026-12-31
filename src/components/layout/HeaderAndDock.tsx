import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CalendarCheck,
  Home,
  Menu,
  MessageCircle,
  PartyPopper,
  ReceiptText,
  Sparkles,
} from 'lucide-react';
import { COPY, SITE_META, type Lang } from '@/data/siteConfig';
import { GolandBadge } from '@/components/brand/LodgeOrnaments';
import { cn } from '@/lib/utils';

interface HeaderAndDockProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  onOpenMenu: () => void;
  onNavigate: (id: string) => void;
  activeSection: string;
}

export function HeaderAndDock({
  lang,
  onToggleLang,
  onOpenMenu,
  onNavigate,
  activeSection,
}: HeaderAndDockProps) {
  const [scrolled, setScrolled] = useState(false);
  const reduced = useReducedMotion();
  const isRtl = lang === 'he';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const dockItems = [
    { id: 'home', label: { he: 'ראשי', en: 'Home' }, icon: Home },
    { id: 'pillars', label: { he: 'אטרקציות', en: 'Play' }, icon: Sparkles },
    { id: 'parties', label: { he: 'מסיבות', en: 'Parties' }, icon: PartyPopper },
    { id: 'prices', label: { he: 'מחירים', en: 'Prices' }, icon: ReceiptText },
  ];

  return (
    <>
      {/* Persistent Top Header */}
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,box-shadow] duration-300',
          scrolled
            ? 'border-b border-[#d5c5ad]/90 bg-[#f4ece0]/92 shadow-[0_6px_24px_-12px_rgba(32,27,23,0.22)] backdrop-blur-md'
            : 'border-b border-transparent bg-[#f4ece0]/78 backdrop-blur-[6px]'
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-2 px-3.5 md:h-[70px] md:px-7">
          {/* Corner-Bloom Menu Trigger + Wordmark */}
          <div className="flex items-center gap-2.5 md:gap-4">
            <button
              type="button"
              onClick={onOpenMenu}
              aria-label={COPY.navMenuBtn[lang]}
              className="press-detent mobile-tap-safe inline-flex items-center gap-2 rounded-full border border-[#3b281b]/20 bg-[#fbf6ee] px-3.5 py-2 text-sm font-bold text-[#231c17] shadow-[var(--shadow-lodge-sm)] hover:bg-[#e8dcc8]"
            >
              <Menu className="size-4 text-[#35502f]" />
              <span className="hidden sm:inline">{COPY.navMenuBtn[lang]}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="press-detent rounded-full py-1 focus-visible:outline-offset-4"
              aria-label="GO.Land Home"
            >
              <GolandBadge compact />
            </button>
          </div>

          {/* Desktop subtle quick links */}
          <nav
            aria-label="Quick navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {[
              { id: 'pillars', label: { he: 'חוויות', en: 'Activities' } },
              { id: 'gallery', label: { he: 'גלריה', en: 'Gallery' } },
              { id: 'parties', label: { he: 'מסיבות ואירועים', en: 'Parties' } },
              { id: 'prices', label: { he: 'מחירים ושעות', en: 'Prices & Hours' } },
              { id: 'contact', label: { he: 'צור קשר', en: 'Contact' } },
            ].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={cn(
                    'relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors',
                    isActive
                      ? 'text-[#35502f]'
                      : 'text-[#4a3b2f] hover:bg-[#e8dcc8]/60 hover:text-[#231c17]'
                  )}
                >
                  {item.label[lang]}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={
                        reduced
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-[#c98229]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Language Switcher + CTA */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Shared-element layoutId bilingual switcher */}
            <div
              role="group"
              aria-label={isRtl ? 'בחירת שפה' : 'Language selector'}
              className="relative inline-flex items-center rounded-full border border-[#3b281b]/18 bg-[#e8dcc8]/85 p-1 shadow-inner"
            >
              {(['he', 'en'] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onToggleLang(code)}
                    aria-pressed={active}
                    className={cn(
                      'relative z-10 min-w-[40px] rounded-full px-2.5 py-1.5 text-xs font-extrabold transition-colors md:px-3',
                      active ? 'text-[#fbf6ee]' : 'text-[#3b281b] hover:text-[#231c17]'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="lang-pill"
                        transition={
                          reduced
                            ? { duration: 0.01 }
                            : { type: 'spring', stiffness: 460, damping: 34 }
                        }
                        className="absolute inset-0 -z-10 rounded-full bg-[#35502f] shadow-sm"
                      />
                    )}
                    {code === 'he' ? 'עב' : 'EN'}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('parties')}
              className="press-detent hidden items-center gap-1.5 rounded-full bg-[#c98229] px-4 py-2 text-sm font-extrabold text-[#1d1610] shadow-[0_8px_18px_-8px_rgba(201,130,41,0.75)] hover:bg-[#d89135] sm:inline-flex"
            >
              <CalendarCheck className="size-4" />
              <span>{COPY.navBookBtn[lang]}</span>
            </button>
          </div>
        </div>

        {/* Native CSS scroll-driven amber progress hairline (animation-timeline declared AFTER animation) */}
        <div className="h-[2.5px] w-full bg-transparent">
          <div className="scroll-amber-rail h-full w-full bg-gradient-to-r from-[#35502f] via-[#c98229] to-[#e8ae54]" />
        </div>
      </header>

      {/* Mobile Thumb-Friendly Bottom Dock (<768px) */}
      <nav
        aria-label={isRtl ? 'ניווט מהיר לנייד' : 'Mobile quick dock'}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#d5c5ad] bg-[#fbf6ee]/96 px-2 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] shadow-[0_-8px_28px_-14px_rgba(32,27,23,0.28)] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-[440px] grid-cols-5 items-center gap-1">
          {dockItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={cn(
                  'press-detent relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] font-bold transition-colors',
                  active ? 'bg-[#35502f]/10 text-[#35502f]' : 'text-[#5c4d40]'
                )}
              >
                <Icon className="size-[18px]" />
                <span className="truncate">{item.label[lang]}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={onOpenMenu}
            className="press-detent flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl bg-[#35502f] px-1 py-1 text-[11px] font-bold text-[#fbf6ee] shadow-sm"
          >
            <Menu className="size-[18px] text-[#e8ae54]" />
            <span>{COPY.navMenuBtn[lang]}</span>
          </button>
        </div>
      </nav>

      {/* Floating WhatsApp Button on every view (cleared above mobile bottom dock!) */}
      <a
        href={SITE_META.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label={
          isRtl
            ? `שליחת הודעת WhatsApp ל-GO.Land בטלפון ${SITE_META.phoneDisplay}`
            : `Message GO.Land on WhatsApp at ${SITE_META.phoneDisplay}`
        }
        className={cn(
          'press-detent fixed z-40 inline-flex items-center gap-2 rounded-full border-2 border-[#fbf6ee] bg-[#25D366] px-3.5 py-3 text-sm font-extrabold text-[#0b2e16] shadow-[0_14px_30px_-8px_rgba(11,46,22,0.52)] md:px-4',
          'bottom-[76px] md:bottom-6',
          isRtl ? 'left-3.5 md:left-6' : 'right-3.5 md:right-6'
        )}
      >
        <MessageCircle className="size-5 shrink-0 fill-[#0b2e16]/10" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
}
