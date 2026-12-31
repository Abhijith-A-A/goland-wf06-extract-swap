import { useEffect, useState } from 'react';
import { Clock, ReceiptText, ShieldCheck, UtensilsCrossed } from 'lucide-react';
import {
  COPY,
  FULL_PRICES,
  HOME_QUICK_PRICES,
  MENU_MAINS,
  MENU_SIDES,
  OPENING_HOURS,
  type Lang,
} from '@/data/siteConfig';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { BrushDivider, OliveSprig } from '@/components/brand/LodgeOrnaments';

export function PricingHoursMenu({
  lang,
  focusMenuSignal,
}: {
  lang: Lang;
  focusMenuSignal: number;
}) {
  const isRtl = lang === 'he';
  const [tab, setTab] = useState<'prices' | 'hours' | 'menu'>('prices');

  useEffect(() => {
    if (focusMenuSignal > 0) setTab('menu');
  }, [focusMenuSignal]);

  return (
    <section id="prices" className="relative scroll-mt-20 bg-[#f4ece0] pt-16 md:pt-24">
      <div className="mx-auto max-w-[1200px] px-4 md:px-7">
        {/* Heading */}
        <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2.5">
              <OliveSprig className="h-5 w-14" />
              <span className="text-xs font-extrabold tracking-wide text-[#6b4423]">
                {isRtl ? 'שקיפות מלאה' : 'Clear & upfront'}
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.1rem,5vw,3.5rem)] font-black leading-[1.03] tracking-[-0.025em] text-[#201b17]">
              {COPY.prices.heading[lang]}
            </h2>
          </div>
          <p className="max-w-md text-base font-medium text-[#4f4033]">
            {COPY.prices.sub[lang]}
          </p>
        </div>

        {/* Home quick summary cards ("No surprises at the door") */}
        <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_QUICK_PRICES.map((row) => (
            <div
              key={row.activity.en}
              className="rounded-2xl border border-[#d5c5ad] bg-[#fbf6ee] p-4 shadow-[var(--shadow-lodge-sm)]"
            >
              <p className="font-display text-sm font-extrabold text-[#201b17]">
                {row.activity[lang]}
              </p>
              <p className="mt-1.5 text-xs font-bold text-[#35502f] tabular-nums">
                {row.detail[lang]}
              </p>
            </div>
          ))}
        </div>

        {/* Detailed Interactive Tabs */}
        <Tabs
          value={tab}
          onValueChange={(v) => setTab(v as 'prices' | 'hours' | 'menu')}
          dir={isRtl ? 'rtl' : 'ltr'}
          className="w-full"
        >
          <TabsList className="no-scrollbar mb-6 flex h-auto w-full justify-start gap-2 overflow-x-auto rounded-2xl border border-[#cbb99e] bg-[#e8dcc8]/85 p-1.5 sm:w-fit">
            <TabsTrigger
              value="prices"
              className="mobile-tap-safe shrink-0 rounded-xl px-4 py-2.5 text-sm font-bold data-[state=active]:bg-[#35502f] data-[state=active]:text-[#fbf6ee]"
            >
              <ReceiptText className="me-1.5 size-4" />
              {isRtl ? 'מחירון פעילויות' : 'Activity Prices'}
            </TabsTrigger>
            <TabsTrigger
              value="hours"
              className="mobile-tap-safe shrink-0 rounded-xl px-4 py-2.5 text-sm font-bold data-[state=active]:bg-[#35502f] data-[state=active]:text-[#fbf6ee]"
            >
              <Clock className="me-1.5 size-4" />
              {isRtl ? 'שעות פתיחה' : 'Opening Hours'}
            </TabsTrigger>
            <TabsTrigger
              value="menu"
              id="prices-menu"
              className="mobile-tap-safe shrink-0 scroll-mt-24 rounded-xl px-4 py-2.5 text-sm font-bold data-[state=active]:bg-[#35502f] data-[state=active]:text-[#fbf6ee]"
            >
              <UtensilsCrossed className="me-1.5 size-4" />
              {isRtl ? 'תפריט אוכל ובר' : 'Food & Bar Menu'}
            </TabsTrigger>
          </TabsList>

          {/* Prices Tab */}
          <TabsContent value="prices" className="mt-0">
            <div className="overflow-hidden rounded-[1.6rem] border border-[#cbb99e] bg-[#fbf6ee] shadow-[var(--shadow-lodge-md)]">
              <div className="hidden sm:block">
                <Table>
                  <TableHeader className="bg-[#35502f]">
                    <TableRow className="hover:bg-[#35502f]">
                      <TableHead className="text-start font-display font-bold text-[#fbf6ee]">
                        {isRtl ? 'פעילות' : 'Activity'}
                      </TableHead>
                      <TableHead className="text-end font-display font-bold text-[#fbf6ee]">
                        {isRtl ? 'מחיר' : 'Price'}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {FULL_PRICES.map((row) => (
                      <TableRow key={row.activity.en} className="border-[#e5d8c2]">
                        <TableCell className="py-4 font-semibold text-[#231c17]">
                          {row.activity[lang]}
                        </TableCell>
                        <TableCell className="py-4 text-end font-display font-extrabold text-[#35502f] tabular-nums">
                          {row.price[lang]}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {/* Narrow mobile clean stacked list */}
              <div className="flex flex-col divide-y divide-[#e5d8c2] sm:hidden">
                {FULL_PRICES.map((row) => (
                  <div key={row.activity.en} className="flex flex-col gap-1 p-4">
                    <span className="text-sm font-bold text-[#231c17]">{row.activity[lang]}</span>
                    <span className="font-display text-base font-black text-[#35502f] tabular-nums">
                      {row.price[lang]}
                    </span>
                  </div>
                ))}
              </div>
              <p className="border-t border-[#e5d8c2] bg-[#e8dcc8]/55 px-4 py-3.5 text-xs font-medium leading-relaxed text-[#4f4033] md:px-6 md:text-sm">
                {COPY.prices.peakNote[lang]}
              </p>
            </div>
          </TabsContent>

          {/* Hours Tab */}
          <TabsContent value="hours" className="mt-0">
            <div className="overflow-hidden rounded-[1.6rem] border border-[#cbb99e] bg-[#fbf6ee] shadow-[var(--shadow-lodge-md)]">
              <div className="hidden sm:block">
                <Table>
                  <TableHeader className="bg-[#35502f]">
                    <TableRow className="hover:bg-[#35502f]">
                      <TableHead className="text-start font-display font-bold text-[#fbf6ee]">
                        {isRtl ? 'ימים' : 'Day'}
                      </TableHead>
                      <TableHead className="text-end font-display font-bold text-[#fbf6ee]">
                        {isRtl ? 'שעות פעילות' : 'Hours'}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {OPENING_HOURS.map((row) => (
                      <TableRow key={row.day.en} className="border-[#e5d8c2]">
                        <TableCell className="py-4 font-bold text-[#231c17]">
                          {row.day[lang]}
                        </TableCell>
                        <TableCell className="py-4 text-end font-medium text-[#3d3126] tabular-nums">
                          {row.hours[lang]}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="flex flex-col divide-y divide-[#e5d8c2] sm:hidden">
                {OPENING_HOURS.map((row) => (
                  <div key={row.day.en} className="flex flex-col gap-1 p-4">
                    <span className="font-display text-sm font-black text-[#231c17]">
                      {row.day[lang]}
                    </span>
                    <span className="text-sm font-medium text-[#4f4033] tabular-nums">
                      {row.hours[lang]}
                    </span>
                  </div>
                ))}
              </div>
              <p className="border-t border-[#e5d8c2] bg-[#e8dcc8]/55 px-4 py-3.5 text-sm font-bold text-[#35502f] md:px-6">
                {COPY.prices.shabbatNote[lang]}
              </p>
            </div>
          </TabsContent>

          {/* Glatt Kosher Food & Bar Menu Tab */}
          <TabsContent value="menu" className="mt-0">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="overflow-hidden rounded-[1.6rem] border border-[#cbb99e] bg-[#fbf6ee] shadow-[var(--shadow-lodge-md)]">
                <div className="bg-[#35502f] px-5 py-3.5 font-display text-base font-extrabold text-[#fbf6ee]">
                  {isRtl ? 'מנות עיקריות' : 'Main items'}
                </div>
                <div className="divide-y divide-[#e5d8c2]">
                  {MENU_MAINS.map((item) => (
                    <div
                      key={item.name.en}
                      className="flex items-center justify-between gap-4 px-5 py-3.5"
                    >
                      <span className="text-sm font-semibold text-[#231c17]">{item.name[lang]}</span>
                      <span className="shrink-0 font-display text-base font-black text-[#35502f] tabular-nums">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden rounded-[1.6rem] border border-[#cbb99e] bg-[#fbf6ee] shadow-[var(--shadow-lodge-md)]">
                <div className="bg-[#6b4423] px-5 py-3.5 font-display text-base font-extrabold text-[#fbf6ee]">
                  {isRtl ? 'תוספות, נשנושים ושתייה' : 'Sides, snacks and drinks'}
                </div>
                <div className="divide-y divide-[#e5d8c2]">
                  {MENU_SIDES.map((item) => (
                    <div
                      key={item.name.en}
                      className="flex items-center justify-between gap-4 px-5 py-3.5"
                    >
                      <span className="text-sm font-semibold text-[#231c17]">{item.name[lang]}</span>
                      <span className="shrink-0 font-display text-base font-black text-[#6b4423] tabular-nums">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[#35502f]/20 bg-[#35502f]/8 px-4 py-3 text-sm font-bold text-[#35502f]">
              <ShieldCheck className="size-4 shrink-0" />
              <span>{COPY.prices.kashrutNote[lang]}</span>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <BrushDivider topColor="#f4ece0" bottomColor="#e8dcc8" className="mt-16 md:mt-24" />
    </section>
  );
}
