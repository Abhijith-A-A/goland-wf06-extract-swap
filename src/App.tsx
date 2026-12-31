import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { type Lang } from '@/data/siteConfig';
import { HeaderAndDock } from '@/components/layout/HeaderAndDock';
import { CornerBloomMenu } from '@/components/layout/CornerBloomMenu';
import { HeroStage } from '@/components/sections/HeroStage';
import { NarrativeIntro } from '@/components/sections/NarrativeIntro';
import { ActivityPillars } from '@/components/sections/ActivityPillars';
import { CurtainGallery } from '@/components/sections/CurtainGallery';
import { CommunityOrbit } from '@/components/sections/CommunityOrbit';
import { PartiesEventsHub } from '@/components/sections/PartiesEventsHub';
import { PricingHoursMenu } from '@/components/sections/PricingHoursMenu';
import { VisitAndClub } from '@/components/sections/VisitAndClub';
import { LodgeFooter } from '@/components/sections/LodgeFooter';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __motionQA?: {
      seek: (progress: number) => void;
      getProgress: () => number;
      setLang: (lang: Lang) => void;
      openMenu: () => void;
      closeMenu: () => void;
      openAccessibility: () => void;
    };
  }
}

const SECTION_IDS = ['home', 'pillars', 'gallery', 'about', 'parties', 'prices', 'contact'];

export default function App() {
  // Default language is Hebrew (RTL) per brief, with instant English (LTR) switch
  const [lang, setLang] = useState<Lang>('he');
  const [menuOpen, setMenuOpen] = useState(false);
  const [accessibilityOpen, setAccessibilityOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [bookingPreset, setBookingPreset] = useState<string | null>(null);
  const [focusMenuSignal, setFocusMenuSignal] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);

  // Sync document dir + lang for full RTL/LTR mirroring
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
  }, [lang]);

  // Single Lenis instance paired with single GSAP ScrollTrigger (fixing reference duplicate-bundle bug!)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Freeze background scroll when Corner-Bloom Menu is open
  useEffect(() => {
    if (menuOpen) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Track active section cleanly via IntersectionObserver
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0.01 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const navigateTo = useCallback((id: string) => {
    if (id === 'prices-menu') {
      setFocusMenuSignal((s) => s + 1);
      const target = document.getElementById('prices');
      if (target) {
        if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: -70 });
        else target.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (id === 'accessibility') {
      setAccessibilityOpen(true);
      return;
    }

    const mapped =
      id === 'groups' || id === 'soldiers' || id === 'camps' ? id : id;
    const el = document.getElementById(mapped);
    if (el) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { offset: -74 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  // Deterministic QA hook for Playwright/DevTools verification at 0%, 33%, 66%, 100%, reverse scroll
  useEffect(() => {
    window.__motionQA = {
      seek: (progress: number) => {
        const clamped = Math.max(0, Math.min(1, progress));
        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const targetY = clamped * maxScroll;
        if (lenisRef.current) {
          lenisRef.current.scrollTo(targetY, { immediate: true, force: true });
        }
        window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
        ScrollTrigger.update();
      },
      getProgress: () => {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        return Math.min(1, Math.max(0, window.scrollY / maxScroll));
      },
      setLang: (nextLang: Lang) => setLang(nextLang),
      openMenu: () => setMenuOpen(true),
      closeMenu: () => setMenuOpen(false),
      openAccessibility: () => setAccessibilityOpen(true),
    };
    return () => {
      delete window.__motionQA;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider>
        <div className="lodge-grain min-h-svh w-full bg-[#f4ece0] text-[#231c17]">
          <HeaderAndDock
            lang={lang}
            onToggleLang={setLang}
            onOpenMenu={() => setMenuOpen(true)}
            onNavigate={navigateTo}
            activeSection={activeSection}
          />

          <CornerBloomMenu
            open={menuOpen}
            onClose={() => setMenuOpen(false)}
            lang={lang}
            onNavigate={navigateTo}
            onOpenAccessibility={() => setAccessibilityOpen(true)}
          />

          <main>
            <HeroStage lang={lang} onNavigate={navigateTo} />
            <NarrativeIntro lang={lang} />
            <ActivityPillars
              lang={lang}
              onNavigate={navigateTo}
              onOpenBooking={(preset) => setBookingPreset(preset)}
            />
            <CurtainGallery lang={lang} />
            <CommunityOrbit lang={lang} />
            <PartiesEventsHub
              lang={lang}
              bookingPreset={bookingPreset}
              onClearPreset={() => setBookingPreset(null)}
            />
            <PricingHoursMenu lang={lang} focusMenuSignal={focusMenuSignal} />
            <VisitAndClub lang={lang} />
          </main>

          <LodgeFooter
            lang={lang}
            onNavigate={navigateTo}
            accessibilityOpen={accessibilityOpen}
            onSetAccessibilityOpen={setAccessibilityOpen}
          />

          <Toaster position={lang === 'he' ? 'bottom-left' : 'bottom-right'} richColors />
        </div>
      </TooltipProvider>
    </MotionConfig>
  );
}
