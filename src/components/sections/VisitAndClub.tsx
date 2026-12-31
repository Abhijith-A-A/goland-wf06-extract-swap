import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Sparkles,
} from 'lucide-react';
import { COPY, MONTHS, SITE_META, type Lang } from '@/data/siteConfig';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { BrushDivider, OliveSprig } from '@/components/brand/LodgeOrnaments';

export function VisitAndClub({ lang }: { lang: Lang }) {
  const isRtl = lang === 'he';

  // Newsletter & Birthday Club form state
  const [clubName, setClubName] = useState('');
  const [clubEmail, setClubEmail] = useState('');
  const [clubPhone, setClubPhone] = useState('');
  const [joinBday, setJoinBday] = useState(false);
  const [bdayMonth, setBdayMonth] = useState('1');
  const [clubDone, setClubDone] = useState(false);

  // Contact form state
  const [cName, setCName] = useState('');
  const [cPhone, setCPhone] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cPlan, setCPlan] = useState('');
  const [cDate, setCDate] = useState('');
  const [contactDone, setContactDone] = useState(false);

  const onClubSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clubName.trim() || !clubEmail.trim()) {
      toast.error(isRtl ? 'נא למלא שם וכתובת אימייל.' : 'Please enter your name and email.');
      return;
    }
    setClubDone(true);
    toast.success(
      isRtl
        ? 'ברוכים הבאים לרשימה של GO.Land!'
        : 'Welcome to the GO.Land opening list!'
    );
  };

  const onContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cName.trim() || !cPhone.trim()) {
      toast.error(isRtl ? 'נא למלא שם ומספר טלפון.' : 'Please enter your name and phone.');
      return;
    }
    setContactDone(true);
    toast.success(
      isRtl
        ? `ההודעה מוכנה לשליחה אל ${SITE_META.email}`
        : `Message ready for ${SITE_META.email}`
    );
  };

  return (
    <section id="contact" className="relative scroll-mt-20 bg-[#e8dcc8] pt-16 md:pt-24">
      <div className="mx-auto max-w-[1320px] px-4 md:px-7">
        {/* Opening Summer 2028 Newsletter & Birthday Club Card */}
        <div
          id="club"
          className="scroll-mt-24 overflow-hidden rounded-[2rem] border border-[#e8ae54]/35 basalt-surface p-6 text-[#fbf6ee] shadow-[var(--shadow-lodge-lg)] md:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#e8ae54] px-3.5 py-1 text-xs font-extrabold text-[#1d1610]">
                <Sparkles className="size-3.5" />
                <span>{SITE_META.openingBanner.badge[lang]}</span>
              </div>
              <h2 className="font-display text-3xl font-black leading-[1.08] md:text-4xl">
                {SITE_META.openingBanner.title[lang]}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#e8dcc8] md:text-base">
                {SITE_META.openingBanner.sub[lang]}
              </p>
            </div>

            <div className="lg:col-span-7">
              {clubDone ? (
                <div className="flex items-start gap-3 rounded-2xl border border-[#e8ae54]/40 bg-[#fbf6ee]/10 p-5">
                  <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-[#e8ae54]" />
                  <div>
                    <p className="font-display text-lg font-extrabold text-[#fbf6ee]">
                      {isRtl ? 'נרשמתם בהצלחה!' : "You're on the list!"}
                    </p>
                    <p className="mt-1 text-sm text-[#e8dcc8]">
                      {isRtl
                        ? `שומרים את הפרטים שלכם לעדכוני קיץ 2028${joinBday ? ' ולמועדון ימי ההולדת' : ''} (${SITE_META.email}).`
                        : `Saved for Summer 2028 opening news${joinBday ? ' & the Birthday Club' : ''} (${SITE_META.email}).`}
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={onClubSubmit}
                  className="grid grid-cols-1 gap-3.5 rounded-2xl bg-[#fbf6ee] p-5 text-[#231c17] sm:grid-cols-2"
                >
                  <div>
                    <Label htmlFor="club-name" className="text-xs font-bold">
                      {isRtl ? 'שם מלא' : 'Name'}
                    </Label>
                    <Input
                      id="club-name"
                      required
                      value={clubName}
                      onChange={(e) => setClubName(e.target.value)}
                      className="mt-1 bg-[#f4ece0]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="club-phone" className="text-xs font-bold">
                      {isRtl ? 'טלפון' : 'Phone'}
                    </Label>
                    <Input
                      id="club-phone"
                      type="tel"
                      dir="ltr"
                      value={clubPhone}
                      onChange={(e) => setClubPhone(e.target.value)}
                      placeholder="+972-..."
                      className="mt-1 bg-[#f4ece0]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="club-email" className="text-xs font-bold">
                      {isRtl ? 'אימייל' : 'Email'}
                    </Label>
                    <Input
                      id="club-email"
                      required
                      type="email"
                      dir="ltr"
                      value={clubEmail}
                      onChange={(e) => setClubEmail(e.target.value)}
                      className="mt-1 bg-[#f4ece0]"
                    />
                  </div>

                  {/* Optional Birthday Club checkbox revealing child's birthday month */}
                  <div className="sm:col-span-2">
                    <div className="flex items-center gap-2.5 rounded-xl border border-[#d5c5ad] bg-[#f4ece0] px-3.5 py-2.5">
                      <Checkbox
                        id="join-bday"
                        checked={joinBday}
                        onCheckedChange={(v) => setJoinBday(Boolean(v))}
                      />
                      <label htmlFor="join-bday" className="cursor-pointer text-sm font-bold text-[#231c17]">
                        {isRtl ? 'הצטרפות למועדון ימי ההולדת (אופציונלי)' : 'Join the Birthday Club (optional)'}
                      </label>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {joinBday && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="sm:col-span-2"
                      >
                        <Label className="text-xs font-bold">
                          {isRtl ? 'חודש יום ההולדת של הילד/ה' : "Child's birthday month"}
                        </Label>
                        <Select value={bdayMonth} onValueChange={setBdayMonth}>
                          <SelectTrigger className="mt-1 bg-[#f4ece0]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-[#fbf6ee]">
                            <SelectGroup>
                              {MONTHS.map((m) => (
                                <SelectItem key={m.value} value={m.value}>
                                  {m[lang]}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="press-detent mobile-tap-safe w-full rounded-full bg-[#35502f] py-3 text-sm font-extrabold text-[#fbf6ee] hover:bg-[#416039]"
                    >
                      {isRtl ? 'הצטרפות לרשימה' : 'Join the List'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Contact Form + Delek Mall Map & Deep Links */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-2 flex items-center gap-2.5">
              <OliveSprig className="h-5 w-14" />
              <span className="font-script text-lg text-[#6b4423]">
                {SITE_META.address[lang]}
              </span>
            </div>
            <h2 className="font-display text-3xl font-black text-[#201b17] md:text-4xl">
              {COPY.contact.heading[lang]}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4f4033] md:text-base">
              {COPY.contact.sub[lang]}
            </p>

            {/* Tap-to-call, WhatsApp, Waze, Google Maps */}
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <a
                href={SITE_META.phoneHref}
                className="press-detent mobile-tap-safe flex items-center gap-2.5 rounded-2xl border border-[#cbb99e] bg-[#fbf6ee] p-3.5 text-xs font-extrabold text-[#231c17] shadow-sm sm:text-sm"
              >
                <Phone className="size-4 shrink-0 text-[#35502f]" />
                <span dir="ltr" className="truncate">{SITE_META.phoneDisplay}</span>
              </a>
              <a
                href={SITE_META.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="press-detent mobile-tap-safe flex items-center gap-2.5 rounded-2xl bg-[#25D366] p-3.5 text-xs font-extrabold text-[#0b2e16] shadow-sm sm:text-sm"
              >
                <MessageCircle className="size-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
              <a
                href={SITE_META.wazeUrl}
                target="_blank"
                rel="noreferrer"
                className="press-detent mobile-tap-safe flex items-center gap-2.5 rounded-2xl bg-[#35502f] p-3.5 text-xs font-extrabold text-[#fbf6ee] shadow-sm sm:text-sm"
              >
                <Navigation className="size-4 shrink-0 text-[#e8ae54]" />
                <span>{isRtl ? 'פתיחה ב-Waze' : 'Open in Waze'}</span>
              </a>
              <a
                href={SITE_META.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="press-detent mobile-tap-safe flex items-center gap-2.5 rounded-2xl border border-[#cbb99e] bg-[#fbf6ee] p-3.5 text-xs font-extrabold text-[#231c17] shadow-sm sm:text-sm"
              >
                <MapPin className="size-4 shrink-0 text-[#c98229]" />
                <span>Google Maps</span>
              </a>
            </div>

            {/* Embedded Katzrin Map with warm lodge backing card */}
            <div className="timber-frame-light mt-5 overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.05rem] bg-[#e8dcc8]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_50%_40%,#fbf6ee_0%,#e4d5bc_100%)] p-6 text-center"
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-full bg-[#35502f] text-[#e8ae54] shadow-md">
                    <MapPin className="size-6" />
                  </span>
                  <p className="font-display text-lg font-black text-[#201b17]">
                    {SITE_META.address[lang]}
                  </p>
                  <p className="text-xs font-semibold text-[#5c4d40]">
                    {isRtl ? '32.9922°N · 35.6894°E · רמת הגולן' : '32.9922°N · 35.6894°E · Golan Heights'}
                  </p>
                </div>
                <iframe
                  title={SITE_META.address[lang]}
                  src="https://maps.google.com/maps?q=Delek+Mall+Katzrin+Golan+Heights&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="relative z-10 size-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-[1.9rem] border border-[#cbb99e] bg-[#fbf6ee] p-6 shadow-[var(--shadow-lodge-md)] lg:col-span-6 md:p-8">
            <h3 className="font-display text-2xl font-black text-[#201b17]">
              {isRtl ? 'שלחו לנו הודעה' : 'Send us a note'}
            </h3>
            <p className="mt-1 text-xs font-semibold text-[#6b4423]" dir="ltr">
              {SITE_META.email}
            </p>

            {contactDone ? (
              <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#35502f]/25 bg-[#e8dcc8]/55 p-5">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#35502f]" />
                  <p className="text-sm font-semibold text-[#231c17]">
                    {isRtl
                      ? `תודה ${cName}! תוכלו לשלוח מיד במייל או ב-WhatsApp.`
                      : `Thanks ${cName}! You can send your inquiry straight via email or WhatsApp below.`}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={`mailto:${SITE_META.email}?subject=${encodeURIComponent(`GO.Land Contact — ${cName}`)}&body=${encodeURIComponent(`Name: ${cName}\nPhone: ${cPhone}\nEmail: ${cEmail}\nPreferred Date: ${cDate}\nPlan: ${cPlan}`)}`}
                    className="press-detent mobile-tap-safe inline-flex items-center gap-2 rounded-full bg-[#35502f] px-5 py-2.5 text-sm font-extrabold text-[#fbf6ee]"
                  >
                    <Mail className="size-4" />
                    <span>{isRtl ? 'שליחה במייל' : 'Email alan@go-land.co.il'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setContactDone(false)}
                    className="mobile-tap-safe rounded-full border border-[#cbb99e] px-5 py-2.5 text-sm font-bold text-[#231c17]"
                  >
                    {isRtl ? 'טופס חדש' : 'New message'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={onContactSubmit} className="mt-5 flex flex-col gap-4">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="c-name" className="text-xs font-bold">
                      {isRtl ? 'שם מלא' : 'Name'}
                    </Label>
                    <Input
                      id="c-name"
                      required
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                      className="mt-1 bg-[#f4ece0]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="c-phone" className="text-xs font-bold">
                      {isRtl ? 'טלפון' : 'Phone'}
                    </Label>
                    <Input
                      id="c-phone"
                      required
                      type="tel"
                      dir="ltr"
                      value={cPhone}
                      onChange={(e) => setCPhone(e.target.value)}
                      className="mt-1 bg-[#f4ece0]"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="c-email" className="text-xs font-bold">
                      {isRtl ? 'אימייל' : 'Email'}
                    </Label>
                    <Input
                      id="c-email"
                      type="email"
                      dir="ltr"
                      value={cEmail}
                      onChange={(e) => setCEmail(e.target.value)}
                      className="mt-1 bg-[#f4ece0]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="c-date" className="text-xs font-bold">
                      {isRtl ? 'תאריך מועדף' : 'Preferred date'}
                    </Label>
                    <Input
                      id="c-date"
                      type="date"
                      value={cDate}
                      onChange={(e) => setCDate(e.target.value)}
                      className="mt-1 bg-[#f4ece0]"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="c-plan" className="text-xs font-bold">
                    {isRtl ? 'מה אתם מתכננים?' : "What you're planning"}
                  </Label>
                  <Textarea
                    id="c-plan"
                    rows={4}
                    value={cPlan}
                    onChange={(e) => setCPlan(e.target.value)}
                    placeholder={
                      isRtl
                        ? 'יום הולדת, בר/בת מצווה, ערב צוות, גיבוש יחידה, קייטנה או שאלה...'
                        : 'Birthday party, bar/bat mitzvah, corporate outing, IDF unit day, camp, or general question...'
                    }
                    className="mt-1 bg-[#f4ece0]"
                  />
                </div>
                <button
                  type="submit"
                  className="press-detent mobile-tap-safe w-full rounded-full bg-[#c98229] py-3.5 text-sm font-extrabold text-[#1d1610] shadow-md hover:bg-[#d89135]"
                >
                  {isRtl ? 'שליחה אל GO.Land' : 'Send to GO.Land'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <BrushDivider topColor="#e8dcc8" bottomColor="#201b17" className="mt-16 md:mt-24" />
    </section>
  );
}
