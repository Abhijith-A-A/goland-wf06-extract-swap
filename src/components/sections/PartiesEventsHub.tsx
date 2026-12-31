import { useState } from 'react';
import { toast } from 'sonner';
import {
  Building2,
  CalendarHeart,
  CheckCircle2,
  GraduationCap,
  Mail,
  MessageCircle,
  Shield,
  Users,
} from 'lucide-react';
import {
  COPY,
  PARTY_PACKAGES,
  SITE_META,
  type Lang,
  type PartyPackage,
} from '@/data/siteConfig';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { OliveSprig } from '@/components/brand/LodgeOrnaments';
import { cn } from '@/lib/utils';

interface PartiesEventsHubProps {
  lang: Lang;
  bookingPreset: string | null;
  onClearPreset: () => void;
}

export function PartiesEventsHub({
  lang,
  bookingPreset,
  onClearPreset,
}: PartiesEventsHubProps) {
  const isRtl = lang === 'he';
  const [selectedPkgId, setSelectedPkgId] = useState<PartyPackage['id']>('birthday');
  const [addonEnabled, setAddonEnabled] = useState<Record<string, boolean>>({
    birthday: false,
    barmitzvah: false,
    corporate: false,
  });
  const [campWeeks, setCampWeeks] = useState<number[]>([2]);

  // "Check a Date" inquiry modal state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [partyType, setPartyType] = useState('birthday');
  const [guestCount, setGuestCount] = useState('20');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  // React to external CTA presets
  if (bookingPreset && !dialogOpen) {
    setPartyType(bookingPreset);
    setSubmittedSummary(null);
    setDialogOpen(true);
    onClearPreset();
  }

  const activePkg = PARTY_PACKAGES.find((p) => p.id === selectedPkgId) ?? PARTY_PACKAGES[0];
  const pkgTotal =
    activePkg.basePrice + (addonEnabled[activePkg.id] ? activePkg.addonPrice : 0);

  const openInquiry = (preset: string) => {
    setPartyType(preset);
    setGuestCount(preset === 'barmitzvah' ? '40' : preset === 'corporate' ? '10' : '20');
    setSubmittedSummary(null);
    setDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      toast.error(isRtl ? 'נא למלא שם וטלפון כדי לבדוק תאריך.' : 'Please enter your name and phone number.');
      return;
    }
    const summary = isRtl
      ? `תודה ${name}! פנייתכם עבור ${partyType} (${guestCount} משתתפים${date ? `, תאריך ${date}` : ''}) מוכנה לשליחה אל ${SITE_META.email}.`
      : `Thanks ${name}! Your ${partyType} inquiry (${guestCount} guests${date ? `, date ${date}` : ''}) is ready for ${SITE_META.email}.`;
    setSubmittedSummary(summary);
    toast.success(isRtl ? 'הפרטים נשמרו לבדיקת תאריך!' : 'Inquiry ready — check confirmation below!');
  };

  const mailtoBody = encodeURIComponent(
    `GO.Land Inquiry\nName: ${name}\nPhone: ${phone}\nType: ${partyType}\nDate: ${date || 'Flexible'}\nGuests/Children: ${guestCount}\nAdd-on selected: ${addonEnabled[partyType] ? 'Yes' : 'No'}`
  );

  return (
    <section
      id="parties"
      className="relative scroll-mt-20 bg-[#e8dcc8] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 md:px-7">
        {/* Heading */}
        <div className="mb-8 max-w-3xl md:mb-12">
          <div className="mb-2 flex items-center gap-2.5">
            <OliveSprig className="h-5 w-14" />
            <span className="text-xs font-extrabold tracking-wide text-[#6b4423]">
              {isRtl ? 'מסיבות, אירועים וקהילה' : 'Celebrations & groups'}
            </span>
          </div>
          <h2 className="font-display text-[clamp(2.1rem,5vw,3.6rem)] font-black leading-[1.03] tracking-[-0.025em] text-[#201b17]">
            {COPY.parties.heading[lang]}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4f4033] md:text-lg">
            {COPY.parties.sub[lang]}
          </p>
        </div>

        {/* Main Interactive Tabs (Parties / Groups / Soldiers & IDF / Camps) */}
        <Tabs defaultValue="parties" dir={isRtl ? 'rtl' : 'ltr'} className="w-full">
          <TabsList className="no-scrollbar mb-7 flex h-auto w-full justify-start gap-2 overflow-x-auto rounded-2xl border border-[#cbb99e] bg-[#fbf6ee] p-1.5 shadow-sm sm:w-fit">
            <TabsTrigger
              value="parties"
              className="mobile-tap-safe shrink-0 rounded-xl px-4 py-2.5 text-sm font-bold data-[state=active]:bg-[#35502f] data-[state=active]:text-[#fbf6ee]"
            >
              <CalendarHeart className="me-1.5 size-4" />
              {isRtl ? 'ימי הולדת ובר מצווה' : 'Parties'}
            </TabsTrigger>
            <TabsTrigger
              value="groups"
              id="groups"
              className="mobile-tap-safe shrink-0 scroll-mt-24 rounded-xl px-4 py-2.5 text-sm font-bold data-[state=active]:bg-[#35502f] data-[state=active]:text-[#fbf6ee]"
            >
              <Building2 className="me-1.5 size-4" />
              {isRtl ? 'חברות ואירועים' : 'Groups & Corporate'}
            </TabsTrigger>
            <TabsTrigger
              value="soldiers"
              id="soldiers"
              className="mobile-tap-safe shrink-0 scroll-mt-24 rounded-xl px-4 py-2.5 text-sm font-bold data-[state=active]:bg-[#35502f] data-[state=active]:text-[#fbf6ee]"
            >
              <Shield className="me-1.5 size-4" />
              {isRtl ? 'חיילים וצה״ל' : 'Soldiers & IDF'}
            </TabsTrigger>
            <TabsTrigger
              value="camps"
              id="camps"
              className="mobile-tap-safe shrink-0 scroll-mt-24 rounded-xl px-4 py-2.5 text-sm font-bold data-[state=active]:bg-[#35502f] data-[state=active]:text-[#fbf6ee]"
            >
              <GraduationCap className="me-1.5 size-4" />
              {isRtl ? 'קייטנות' : 'Camps'}
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: Parties Configurator (Home party cards + live estimator!) */}
          <TabsContent value="parties" className="mt-0">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Party Cards selector */}
              <div className="flex flex-col gap-4 lg:col-span-5">
                {PARTY_PACKAGES.filter((p) => p.id !== 'corporate').map((pkg) => {
                  const isSelected = selectedPkgId === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPkgId(pkg.id)}
                      className={cn(
                        'press-detent flex flex-col gap-2 rounded-[1.5rem] border p-5 text-start shadow-[var(--shadow-lodge-sm)] transition-colors',
                        isSelected
                          ? 'border-[#35502f] bg-[#35502f] text-[#fbf6ee]'
                          : 'border-[#cbb99e] bg-[#fbf6ee] text-[#231c17] hover:border-[#c98229]'
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-xl font-black">
                          {pkg.title[lang]}
                        </span>
                        <Badge
                          className={cn(
                            'tabular-nums font-extrabold',
                            isSelected
                              ? 'bg-[#e8ae54] text-[#1d1610]'
                              : 'bg-[#e8dcc8] text-[#231c17]'
                          )}
                        >
                          ₪{pkg.basePrice.toLocaleString()}
                        </Badge>
                      </div>
                      <p
                        className={cn(
                          'text-sm font-semibold',
                          isSelected ? 'text-[#e8dcc8]' : 'text-[#5c4d40]'
                        )}
                      >
                        {pkg.duration[lang]} · {pkg.capacity[lang]}
                      </p>
                    </button>
                  );
                })}
                <p className="px-2 text-xs leading-relaxed text-[#5c4d40]">
                  {COPY.parties.extraNote[lang]}
                </p>
              </div>

              {/* Active Party Live Configurator Panel */}
              <div className="rounded-[1.85rem] border border-[#cbb99e] bg-[#fbf6ee] p-5 shadow-[var(--shadow-lodge-md)] md:p-7 lg:col-span-7">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                  <div className="timber-frame-light md:col-span-5">
                    <div className="photo-vignette aspect-[4/3] overflow-hidden rounded-[1rem] bg-[#201b17] md:aspect-[4/5]">
                      <img
                        src={activePkg.image.src}
                        alt={activePkg.image.alt[lang]}
                        className="size-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col justify-between gap-5 md:col-span-7">
                    <div>
                      <p className="text-xs font-extrabold text-[#c98229]">
                        {isRtl ? 'מחיר פתיחה' : 'Opening price'} · {activePkg.duration[lang]} · {activePkg.capacity[lang]}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-black text-[#201b17] md:text-3xl">
                        {activePkg.title[lang]}
                      </h3>

                      <ul className="mt-4 flex flex-col gap-2">
                        {activePkg.included.map((line) => (
                          <li key={line.en} className="flex items-start gap-2 text-sm text-[#3d3126]">
                            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#35502f]" />
                            <span>{line[lang]}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Interactive Add-on Toggle Switch */}
                      <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[#d5c5ad] bg-[#f4ece0] p-3.5">
                        <label
                          htmlFor={`addon-${activePkg.id}`}
                          className="cursor-pointer text-sm font-bold text-[#231c17]"
                        >
                          {activePkg.addonLabel[lang]}
                          <span className="block text-xs font-extrabold text-[#c98229] tabular-nums">
                            +₪{activePkg.addonPrice.toLocaleString()}
                          </span>
                        </label>
                        <Switch
                          id={`addon-${activePkg.id}`}
                          checked={!!addonEnabled[activePkg.id]}
                          onCheckedChange={(checked) =>
                            setAddonEnabled((prev) => ({
                              ...prev,
                              [activePkg.id]: checked,
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#d5c5ad] pt-4">
                      <div>
                        <span className="block text-xs font-semibold text-[#5c4d40]">
                          {isRtl ? 'סה״כ משוער' : 'Estimated package total'}
                        </span>
                        <span
                          dir="ltr"
                          className="font-display text-3xl font-black text-[#35502f] tabular-nums"
                        >
                          ₪{pkgTotal.toLocaleString()}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => openInquiry(activePkg.id)}
                        className="press-detent mobile-tap-safe rounded-full bg-[#c98229] px-6 py-3 text-sm font-extrabold text-[#1d1610] shadow-md hover:bg-[#d89135]"
                      >
                        {COPY.parties.checkDateCta[lang]}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* TAB 2: Corporate, Groups & Local Business Sponsors */}
          <TabsContent value="groups" className="mt-0">
            {(() => {
              const corp = PARTY_PACKAGES.find((p) => p.id === 'corporate')!;
              const corpTotal =
                corp.basePrice + (addonEnabled.corporate ? corp.addonPrice : 0);
              return (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="rounded-[1.85rem] border border-[#cbb99e] bg-[#fbf6ee] p-6 shadow-[var(--shadow-lodge-md)] lg:col-span-7">
                    <Badge className="mb-3 bg-[#35502f] text-[#fbf6ee]">
                      {corp.duration[lang]} · {corp.capacity[lang]}
                    </Badge>
                    <h3 className="font-display text-3xl font-black text-[#201b17]">
                      {corp.title[lang]} — {isRtl ? 'מחיר פתיחה' : 'Opening'} ₪1,300
                    </h3>
                    <p className="mt-2 text-base text-[#4f4033]">
                      {isRtl
                        ? 'באולינג ולייזר טאג הם שוברי הקרח הקלים ביותר שיש: כולם יכולים לשחק, וכולם יוצאים עם חיוך.'
                        : 'Bowling and laser tag are the easiest team-builders there are: everyone can play, and everyone ends up laughing.'}
                    </p>
                    <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {corp.included.map((item) => (
                        <li key={item.en} className="flex items-center gap-2 text-sm text-[#3d3126]">
                          <CheckCircle2 className="size-4 shrink-0 text-[#35502f]" />
                          <span>{item[lang]}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[#d5c5ad] bg-[#f4ece0] p-3.5">
                      <label htmlFor="addon-corp" className="cursor-pointer text-sm font-bold text-[#231c17]">
                        {corp.addonLabel[lang]}
                        <span className="block text-xs font-extrabold text-[#c98229] tabular-nums">
                          +₪{corp.addonPrice}
                        </span>
                      </label>
                      <Switch
                        id="addon-corp"
                        checked={!!addonEnabled.corporate}
                        onCheckedChange={(checked) =>
                          setAddonEnabled((prev) => ({ ...prev, corporate: checked }))
                        }
                      />
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#d5c5ad] pt-4">
                      <span dir="ltr" className="font-display text-3xl font-black text-[#35502f] tabular-nums">
                        ₪{corpTotal.toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => openInquiry('corporate')}
                        className="press-detent mobile-tap-safe rounded-full bg-[#c98229] px-6 py-3 text-sm font-extrabold text-[#1d1610]"
                      >
                        {isRtl ? 'תכנון אירוע צוות' : 'Plan a Group Event'}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 lg:col-span-5">
                    <div className="rounded-[1.6rem] border border-[#cbb99e] bg-[#fbf6ee] p-5 shadow-sm">
                      <Users className="mb-2 size-5 text-[#35502f]" />
                      <h4 className="font-display text-lg font-extrabold text-[#201b17]">
                        {isRtl ? 'בתי ספר, תנועות נוער וארגונים' : 'Schools, Youth & Custom Venue Buyouts'}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4f4033]">
                        {COPY.parties.groupsNote[lang]}
                      </p>
                    </div>
                    <div className="basalt-surface rounded-[1.6rem] border border-[#e8ae54]/30 p-5 text-[#fbf6ee] shadow-md">
                      <h4 className="font-display text-lg font-extrabold text-[#e8ae54]">
                        {COPY.parties.sponsorTitle[lang]}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#e8dcc8]">
                        {COPY.parties.sponsorBody[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })()}
          </TabsContent>

          {/* TAB 3: Soldiers & IDF */}
          <TabsContent value="soldiers" className="mt-0">
            <div className="basalt-surface grid grid-cols-1 items-center gap-7 rounded-[1.9rem] border border-[#e8ae54]/30 p-6 text-[#fbf6ee] shadow-[var(--shadow-lodge-lg)] md:grid-cols-12 md:p-9">
              <div className="flex flex-col gap-4 md:col-span-7">
                <Badge className="w-fit bg-[#e8ae54] text-[#1d1610] font-extrabold">
                  {isRtl ? '30% הנחה בהצגת חוגר' : '30% Off · Valid IDF ID'}
                </Badge>
                <h3 className="font-display text-3xl font-black md:text-4xl">
                  {COPY.parties.soldiers.title[lang]}
                </h3>
                <p className="text-base leading-relaxed text-[#e8dcc8]">
                  {COPY.parties.soldiers.body[lang]}
                </p>
                <p className="rounded-2xl border border-[#e8ae54]/25 bg-[#fbf6ee]/8 p-4 text-sm font-semibold text-[#fbf6ee]">
                  {COPY.parties.soldiers.units[lang]}
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => openInquiry('idf-unit')}
                    className="press-detent mobile-tap-safe rounded-full bg-[#e8ae54] px-6 py-3 text-sm font-extrabold text-[#1d1610]"
                  >
                    {isRtl ? 'תיאום יציאת יחידה (20–50)' : 'Book Unit Outing (20–50)'}
                  </button>
                  <a
                    href={SITE_META.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="press-detent mobile-tap-safe inline-flex items-center gap-2 rounded-full border border-[#e8dcc8]/35 px-5 py-3 text-sm font-bold text-[#fbf6ee]"
                  >
                    <MessageCircle className="size-4 text-[#25D366]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
              <div className="timber-frame md:col-span-5">
                <div className="photo-vignette aspect-[4/3] overflow-hidden rounded-[1rem]">
                  <img
                    src="./images/venue/laser-tag-mezzanine.jpg"
                    alt={isRtl ? 'זירת הלייזר טאג הדו-קומתית לימי גיבוש יחידות' : 'Two-level Laser Tag arena ideal for IDF unit outings'}
                    className="size-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </TabsContent>

          {/* TAB 4: Holiday Camps with interactive week estimator */}
          <TabsContent value="camps" className="mt-0">
            <div className="grid grid-cols-1 gap-6 rounded-[1.9rem] border border-[#cbb99e] bg-[#fbf6ee] p-6 shadow-[var(--shadow-lodge-md)] md:grid-cols-12 md:p-9">
              <div className="flex flex-col gap-4 md:col-span-7">
                <Badge className="w-fit bg-[#35502f] text-[#fbf6ee]">
                  {isRtl ? 'א׳–ה׳ · 09:00–12:00' : 'Sun–Thu · 9:00 AM–12:00 PM'}
                </Badge>
                <h3 className="font-display text-3xl font-black text-[#201b17]">
                  {COPY.parties.camps.title[lang]}
                </h3>
                <p className="text-base leading-relaxed text-[#3d3126]">
                  {COPY.parties.camps.body[lang]}
                </p>
                <p className="text-sm leading-relaxed text-[#524335]">
                  {COPY.parties.camps.details[lang]}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {['3–4', '5–6', '7–8', '9–10'].map((grade) => (
                    <span
                      key={grade}
                      className="rounded-full border border-[#d5c5ad] bg-[#f4ece0] px-3.5 py-1.5 text-xs font-extrabold text-[#231c17]"
                    >
                      {isRtl ? `כיתות ${grade}` : `Grades ${grade}`}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#d5c5ad] bg-[#f4ece0] p-5 md:col-span-5">
                <div>
                  <p className="text-xs font-bold text-[#6b4423]">
                    {isRtl ? 'מחשבון שבועות קייטנה (₪400 לשבוע לילד)' : 'Camp Week Estimator (₪400 / child / week)'}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#231c17]">
                      {isRtl ? 'מספר שבועות' : 'Weeks selected'}
                    </span>
                    <span className="font-display text-xl font-black text-[#35502f] tabular-nums">
                      {campWeeks[0]}
                    </span>
                  </div>
                  <Slider
                    value={campWeeks}
                    onValueChange={setCampWeeks}
                    min={1}
                    max={7}
                    step={1}
                    className="mt-4"
                    aria-label={isRtl ? 'בחירת מספר שבועות' : 'Select number of camp weeks'}
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#d5c5ad] pt-4">
                  <span dir="ltr" className="font-display text-3xl font-black text-[#35502f] tabular-nums">
                    ₪{(campWeeks[0] * 400).toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => openInquiry('camp')}
                    className="press-detent mobile-tap-safe rounded-full bg-[#35502f] px-5 py-2.5 text-sm font-extrabold text-[#fbf6ee]"
                  >
                    {isRtl ? 'התעניינות בקייטנה' : 'Ask about Camps'}
                  </button>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Interactive "Check a Date" / Inquiry Dialog targeting alan@go-land.co.il */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="border-[#cbb99e] bg-[#fbf6ee] text-[#231c17] sm:max-w-[480px]">
          <DialogHeader className="text-start">
            <DialogTitle className="font-display text-2xl font-black text-[#201b17]">
              {COPY.parties.checkDateCta[lang]}
            </DialogTitle>
            <DialogDescription className="text-sm text-[#5c4d40]">
              {isRtl
                ? `כל פנייה נשלחת ישירות אל ${SITE_META.email}.`
                : `Every inquiry routes directly to ${SITE_META.email}.`}
            </DialogDescription>
          </DialogHeader>

          {submittedSummary ? (
            <div className="flex flex-col gap-4 rounded-2xl border border-[#35502f]/25 bg-[#e8dcc8]/50 p-5">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#35502f]" />
                <p className="text-sm font-semibold leading-relaxed text-[#231c17]">
                  {submittedSummary}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${SITE_META.email}?subject=${encodeURIComponent('GO.Land Party / Booking Inquiry')}&body=${mailtoBody}`}
                  className="press-detent mobile-tap-safe inline-flex items-center gap-2 rounded-full bg-[#35502f] px-5 py-2.5 text-sm font-extrabold text-[#fbf6ee]"
                >
                  <Mail className="size-4" />
                  <span>{isRtl ? 'פתיחת דוא״ל' : 'Send via Email'}</span>
                </a>
                <a
                  href={`${SITE_META.whatsappHref}?text=${mailtoBody}`}
                  target="_blank"
                  rel="noreferrer"
                  className="press-detent mobile-tap-safe inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-extrabold text-[#0b2e16]"
                >
                  <MessageCircle className="size-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-3.5">
              <div>
                <Label htmlFor="inq-name" className="text-xs font-bold">
                  {isRtl ? 'שם מלא' : 'Name'}
                </Label>
                <Input
                  id="inq-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 bg-[#f4ece0]"
                />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <Label htmlFor="inq-phone" className="text-xs font-bold">
                    {isRtl ? 'טלפון' : 'Phone'}
                  </Label>
                  <Input
                    id="inq-phone"
                    required
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+972-..."
                    className="mt-1 bg-[#f4ece0]"
                  />
                </div>
                <div>
                  <Label htmlFor="inq-date" className="text-xs font-bold">
                    {isRtl ? 'תאריך מועדף' : 'Preferred date'}
                  </Label>
                  <Input
                    id="inq-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1 bg-[#f4ece0]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <Label className="text-xs font-bold">
                    {isRtl ? 'סוג מסיבה / פעילות' : 'Type of party / session'}
                  </Label>
                  <Select value={partyType} onValueChange={setPartyType}>
                    <SelectTrigger className="mt-1 bg-[#f4ece0]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#fbf6ee]">
                      <SelectGroup>
                        <SelectItem value="birthday">{isRtl ? 'יום הולדת' : 'Birthday Party'}</SelectItem>
                        <SelectItem value="barmitzvah">{isRtl ? 'בר/בת מצווה' : 'Bar/Bat Mitzvah'}</SelectItem>
                        <SelectItem value="corporate">{isRtl ? 'אירוע חברה' : 'Corporate Event'}</SelectItem>
                        <SelectItem value="idf-unit">{isRtl ? 'יום גיבוש יחידה' : 'IDF Unit Outing'}</SelectItem>
                        <SelectItem value="vr">{isRtl ? 'סשן VR' : 'VR Session'}</SelectItem>
                        <SelectItem value="lasertag">{isRtl ? 'משחק לייזר טאג' : 'Laser Tag Game'}</SelectItem>
                        <SelectItem value="camp">{isRtl ? 'קייטנה' : 'Holiday Camp'}</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="inq-guests" className="text-xs font-bold">
                    {isRtl ? 'מספר ילדים / משתתפים' : 'Number of children / guests'}
                  </Label>
                  <Input
                    id="inq-guests"
                    type="number"
                    min={1}
                    max={150}
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="mt-1 bg-[#f4ece0] tabular-nums"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="press-detent mobile-tap-safe mt-2 w-full rounded-full bg-[#35502f] py-3 text-sm font-extrabold text-[#fbf6ee] hover:bg-[#416039]"
              >
                {COPY.parties.checkDateCta[lang]}
              </button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
