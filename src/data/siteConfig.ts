export type Lang = 'he' | 'en';

export interface BilingualText {
  he: string;
  en: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: BilingualText;
  caption: BilingualText;
  locationLabel: BilingualText;
  isIllustrative: boolean;
}

export interface MenuItemRow {
  name: BilingualText;
  price: string;
  note?: BilingualText;
}

export const SITE_META = {
  brandName: 'GO.Land', // ALWAYS Latin letters in both HE and EN
  phoneDisplay: '+972-58-497-6543',
  phoneHref: 'tel:+972584976543',
  whatsappHref: 'https://wa.me/972584976543',
  email: 'alan@go-land.co.il',
  address: {
    he: 'GO.Land, קניון דלק, קצרין',
    en: 'GO.Land, Delek Mall, Katzrin',
  },
  wazeUrl: 'https://waze.com/ul?q=Delek%20Mall%20Katzrin%20Israel&navigate=yes',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Delek+Mall+Katzrin+Golan+Heights+Israel',
  googleMapsEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=35.676%2C32.984%2C35.702%2C33.001&layer=mapnik&marker=32.9922%2C35.6894',
  socials: [
    { platform: 'Facebook', handle: 'GO.Land', href: 'https://facebook.com' },
    { platform: 'Instagram', handle: 'GO.Land', href: 'https://instagram.com' },
    { platform: 'TikTok', handle: 'GO.Land', href: 'https://tiktok.com' },
  ],
  openingBanner: {
    badge: { he: 'פתיחה בקיץ 2028', en: 'Opening Summer, 2028' },
    title: {
      he: 'נפתחים בקיץ 2028 — הצטרפו לרשימה לחדשות פתיחה והטבות',
      en: 'Opening Summer, 2028. Join our list for opening news and offers.',
    },
    sub: {
      he: 'הירשמו גם למועדון ימי ההולדת וקבלו ברכה, הטבה וגישה מוקדמת לתאריכים המבוקשים.',
      en: 'Add the optional Birthday Club for a birthday-month greeting, an offer, and early access to the busiest party dates.',
    },
  },
  accessibilityCoordinatorPlaceholder: '[ACCESSIBILITY COORDINATOR CONTACT]',
};

/**
 * Editable master image catalog.
 * - Uploaded venue photos live in ./images/venue/
 * - Illustrative stock previews live in ./images/extra/ and are visibly tagged so
 *   the owner can swap them cleanly once real venue photography arrives.
 */
export const MEDIA = {
  // 6 uploaded GO.Land venue photos (all creatively framed, never full-page backgrounds)
  bowlingLodge: {
    id: 'bowling-lodge',
    src: './images/venue/bowling-lanes-lodge.jpg',
    alt: {
      he: 'מסלולי הבאולינג ב-GO.Land עם עמודי עץ, עמוד אבן בזלת ובר מואר מול גבעות הגולן',
      en: 'GO.Land bowling lanes with reclaimed timber columns, stone bar, and Golan hills outside the windows',
    },
    caption: {
      he: 'עשרה מסלולי באולינג חמים עם בר אבן ונוף פתוח אל הגולן',
      en: 'Ten modern bowling lanes, timber beams, and a stone bar facing the Golan hills',
    },
    locationLabel: { he: 'אולם הבאולינג', en: 'Bowling Hall' },
    isIllustrative: false,
  },
  partyLoft: {
    id: 'party-loft',
    src: './images/venue/party-loft-mezzanine.jpg',
    alt: {
      he: 'גלריית ימי ההולדת של GO.Land בקומה השנייה המשקיפה על הבר ומסלולי הבאולינג',
      en: 'GO.Land upstairs mezzanine party loft overlooking the stone bar and bowling lanes during a birthday celebration',
    },
    caption: {
      he: 'מתחם ימי הולדת ובר/בת מצווה שמור למעלה, מעל המסלולים והבר',
      en: 'Your reserved upstairs party loft overlooking the lanes and bar',
    },
    locationLabel: { he: 'גלריית מסיבות', en: 'Party Loft' },
    isIllustrative: false,
  },
  vrLodge: {
    id: 'vr-lodge',
    src: './images/venue/vr-arena-lodge.jpg',
    alt: {
      he: 'מתחם GO.Land VR בתוך הבקתה החמה מעץ ואבן לצד מסלולי הבאולינג',
      en: 'GO.Land VR Arena framed inside the warm timber-and-stone lodge beside the bowling lanes',
    },
    caption: {
      he: 'זירת המציאות המדומה של GO.Land למשימות והרפתקאות משותפות',
      en: 'GO.Land VR Arena for shared virtual missions and team adventures',
    },
    locationLabel: { he: 'זירת VR', en: 'VR Arena' },
    isIllustrative: false,
  },
  laserWestern: {
    id: 'laser-western',
    src: './images/venue/laser-tag-western.jpg',
    alt: {
      he: 'זירת הלייזר טאג הדו-קומתית של GO.Land בסגנון מערבון עם תאורת עששיות חמה',
      en: 'Two-level western-themed GO.Land Laser Tag arena with saloon timber cover and warm lantern glow',
    },
    caption: {
      he: 'שתי קומות, מחסה אמיתי, ומעל 17 מצבי משחק בזירת הלייזר טאג',
      en: 'Two levels, real cover, and over 17 game modes inside the themed Laser Tag arena',
    },
    locationLabel: { he: 'לייזר טאג · רחוב ראשי', en: 'Laser Tag · Main Street' },
    isIllustrative: false,
  },
  laserEntrance: {
    id: 'laser-entrance',
    src: './images/venue/laser-tag-entrance.jpg',
    alt: {
      he: 'הכניסה הכפרית מעץ ואבן בזלת לזירת הלייזר טאג של GO.Land',
      en: 'Rustic timber and dark basalt stone entrance to the two-story GO.Land Laser Tag arena',
    },
    caption: {
      he: 'קורות עץ כפריות ואבן בזלת בכניסה לזירת הלייזר טאג',
      en: 'Timber rafters and basalt stone framing the Laser Tag entrance',
    },
    locationLabel: { he: 'הכניסה ללייזר טאג', en: 'Laser Tag Entrance' },
    isIllustrative: false,
  },
  laserMezzanine: {
    id: 'laser-mezzanine',
    src: './images/venue/laser-tag-mezzanine.jpg',
    alt: {
      he: 'מבט מקומת הגלריה לתוך זירת הלייזר טאג הדו-קומתית של GO.Land',
      en: 'Mezzanine view across the two-level timber and stone Laser Tag arena looking toward the bowling lanes',
    },
    caption: {
      he: 'מבט מהגלריה העליונה על כל הזירה הדו-קומתית',
      en: 'Overlooking both levels from the timber mezzanine walkway',
    },
    locationLabel: { he: 'גלריית הלייזר טאג', en: 'Laser Tag Mezzanine' },
    isIllustrative: false,
  },

  // 6 verified royalty-free illustrative previews (clearly tagged in UI for easy replacement)
  golanGoldenHour: {
    id: 'golan-golden-hour',
    src: './images/extra/golden-hills-hero.jpg',
    alt: {
      he: 'נוף גבעות ירוקות וזהובות בשעת שקיעה — תמונת המחשה לאזור הגולן',
      en: 'Rolling golden-hour hills at dusk — illustrative Golan landscape preview',
    },
    caption: {
      he: 'הגולן בשעת הזהב — מקום קרוב לבית להיאסף בו',
      en: 'Golden hour over the hills — a warm place close to home',
    },
    locationLabel: { he: 'נוף להמחשה · הגולן', en: 'Illustrative · Golan Dusk' },
    isIllustrative: true,
  },
  galileeShore: {
    id: 'galilee-shore',
    src: './images/extra/galilee-hills.jpg',
    alt: {
      he: 'מבט אל הכנרת ואבני הבזלת בגולן מתחת לענפי זית',
      en: 'Sea of Galilee shoreline with basalt stones framed beneath olive branches',
    },
    caption: {
      he: 'אבני בזלת, ענפי זית והרי הגולן מעל הכנרת',
      en: 'Basalt stone, olive shade, and Golan hills above the Sea of Galilee',
    },
    locationLabel: { he: 'נוף להמחשה · הכנרת והגולן', en: 'Illustrative · Galilee View' },
    isIllustrative: true,
  },
  bowlingPinsClean: {
    id: 'bowling-pins-clean',
    src: './images/extra/bowling-pins-green.jpg',
    alt: {
      he: 'פיני באולינג וכדור ירוק על מסלול עץ חם — תמונה להמחשה',
      en: 'Classic bowling pins and olive-green ball rolling on a warm wooden lane — illustrative preview',
    },
    caption: {
      he: 'עשרה מסלולים, נעליים כלולות וניקוד אלקטרוני',
      en: 'Ten lanes, electronic scoring, and shoes included in every price',
    },
    locationLabel: { he: 'להמחשה · מסלולי עץ', en: 'Illustrative · Lane Craft' },
    isIllustrative: true,
  },
  kosherFries: {
    id: 'kosher-fries',
    src: './images/extra/fries-basket.jpg',
    alt: {
      he: 'סלסלת צ׳יפס פריך וחם על שולחן עץ — תמונה להמחשה למטבח הכשר למהדרין',
      en: 'Golden seasoned fries served in a woven basket on timber — illustrative kitchen preview',
    },
    caption: {
      he: 'אוכל כשר גלאט בשרי שמוגש ישר לשולחן או למסלול',
      en: 'Glatt kosher comfort food served in dining or right to your lane',
    },
    locationLabel: { he: 'להמחשה · המטבח והבר', en: 'Illustrative · Kitchen & Bar' },
    isIllustrative: true,
  },
  friendsDining: {
    id: 'friends-dining',
    src: './images/extra/friends-dining.jpg',
    alt: {
      he: 'משפחה וחברים חולקים ארוחה חמה סביב שולחן עץ לאור נרות — תמונה להמחשה',
      en: 'Neighbors and family sharing a warm dinner around a wooden table — illustrative preview',
    },
    caption: {
      he: 'בלי לנסוע לטבריה — ארוחה וערב ביחד ליד הבית',
      en: 'No driving down to Tiberias — dinner and laughter right here in Katzrin',
    },
    locationLabel: { he: 'להמחשה · קהילה', en: 'Illustrative · Gathering' },
    isIllustrative: true,
  },
  twilightPortal: {
    id: 'twilight-portal',
    src: './images/extra/twilight-portal.jpg',
    alt: {
      he: 'הרים בשעת דמדומים עם אור ענבר ושמי תכלת-סגול — אווירה להמחשה לזירת ה-VR',
      en: 'Dramatic mountain peaks at twilight with amber glow and deep indigo sky — illustrative atmosphere',
    },
    caption: {
      he: 'עולמות דמיון למשימות קואופרטיביות ואתגרי צוות ב-VR',
      en: 'Immersive virtual worlds for cooperative missions and team adventures',
    },
    locationLabel: { he: 'להמחשה · עולמות VR', en: 'Illustrative · Virtual Horizons' },
    isIllustrative: true,
  },
} as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  MEDIA.bowlingLodge,
  MEDIA.laserWestern,
  MEDIA.partyLoft,
  MEDIA.vrLodge,
  MEDIA.laserEntrance,
  MEDIA.laserMezzanine,
  MEDIA.bowlingPinsClean,
  MEDIA.kosherFries,
  MEDIA.friendsDining,
  MEDIA.galileeShore,
];

export const ORBIT_ITEMS: GalleryItem[] = [
  MEDIA.bowlingLodge,
  MEDIA.friendsDining,
  MEDIA.laserWestern,
  MEDIA.galileeShore,
  MEDIA.partyLoft,
  MEDIA.kosherFries,
];

export const NAV_MAIN = [
  { id: 'home', label: { he: 'ראשי', en: 'Home' } },
  { id: 'bowling', label: { he: 'באולינג', en: 'Bowling' } },
  { id: 'vr', label: { he: 'זירת VR', en: 'VR Arena' } },
  { id: 'lasertag', label: { he: 'לייזר טאג', en: 'Laser Tag' } },
  { id: 'parties', label: { he: 'מסיבות', en: 'Parties' } },
  { id: 'groups', label: { he: 'קבוצות ואירועים', en: 'Groups & Events' } },
  { id: 'food', label: { he: 'אוכל ובר', en: 'Food & Bar' } },
  { id: 'prices', label: { he: 'מחירים ושעות', en: 'Prices & Hours' } },
  { id: 'contact', label: { he: 'צור קשר', en: 'Contact' } },
] as const;

export const NAV_SECONDARY = [
  { id: 'about', label: { he: 'אודותינו', en: 'About Us' } },
  { id: 'soldiers', label: { he: 'חיילים וצה״ל', en: 'Soldiers & IDF' } },
  { id: 'camps', label: { he: 'קייטנות', en: 'Camps' } },
  { id: 'accessibility', label: { he: 'נגישות', en: 'Accessibility' } },
] as const;

export interface ActivityPillar {
  id: 'bowling' | 'vr' | 'lasertag' | 'food';
  title: BilingualText;
  headline: BilingualText;
  shortDesc: BilingualText;
  fullDesc: BilingualText;
  priceTag: BilingualText;
  image: GalleryItem;
  secondaryImage?: GalleryItem;
  accentKind: 'timber' | 'vr' | 'lasertag' | 'olive';
  specs: { label: BilingualText; value: BilingualText }[];
  highlights: { title: BilingualText; detail: BilingualText }[];
  ctas: { label: BilingualText; action: 'book' | 'party' | 'prices' | 'menu' | 'contact' }[];
}

export const ACTIVITY_PILLARS: ActivityPillar[] = [
  {
    id: 'bowling',
    title: { he: 'באולינג', en: 'Bowling' },
    headline: { he: 'עשרה מסלולים. כל גיל. נעליים כלולות.', en: 'Ten lanes. Every age. Shoes included.' },
    shortDesc: {
      he: 'מסלולים מודרניים עם ניקוד אלקטרוני, ישיבה נוחה ואוכל שמגיע ישר למסלול.',
      en: 'Ten modern lanes with electronic scoring, comfortable seating, and food delivered right to your lane.',
    },
    fullDesc: {
      he: 'עשרת המסלולים המודרניים שלנו מצוידים בניקוד אלקטרוני, פינות ישיבה נוחות וכדורים לכל גיל ורמה — משחקנים בפעם הראשונה ועד קבועי ליגה. השכרת נעליים כלולה בכל מחיר, ואוכל ושתייה מגיעים ישר למסלול.',
      en: 'Our ten modern lanes have electronic scoring, comfortable lane seating and balls for every age and skill level, from first-timers to league regulars. Shoe rental is included in every price, and food and drinks come straight to your lane.',
    },
    priceTag: { he: '₪35 שפל / ₪40 שיא', en: '₪35 off-peak / ₪40 peak' },
    image: MEDIA.bowlingLodge,
    secondaryImage: MEDIA.bowlingPinsClean,
    accentKind: 'timber',
    specs: [
      { label: { he: 'מסלולים', en: 'Lanes' }, value: { he: '10', en: '10' } },
      { label: { he: 'נעליים', en: 'Shoes' }, value: { he: 'כלולות במחיר', en: 'Included' } },
      { label: { he: 'כרטיסייה', en: 'Punch card' }, value: { he: '10+1 חינם', en: '10 + 11th free' } },
    ],
    highlights: [
      {
        title: { he: '3 שעות Power Play!', en: '3-Hour Power Play!' },
        detail: {
          he: 'באולינג ללא הגבלה ימים א׳–ה׳, 13:00–16:00, במחיר ₪80 לאדם. מושלם לגמלאים, הורים עם קטנטנים, סטודנטים ועובדים מהבית. (לא זמין בקיץ ובחופשות בית הספר.)',
          en: 'Unlimited bowling Sunday to Thursday, 1:00 to 4:00 PM, for ₪80 per person. Perfect for retirees, parents with little ones, students and anyone who works from home. (Not available during summer or school holidays.)',
        },
      },
      {
        title: { he: 'ליגת באולינג', en: 'Bowling League' },
        detail: {
          he: 'ימי שני ורביעי, 19:00–22:00. משחקי ליגה ללא הגבלה במחיר ₪500 לחודש.',
          en: 'Mondays and Wednesdays, 7:00 to 10:00 PM. Unlimited league bowling for ₪500 a month.',
        },
      },
      {
        title: { he: 'באולינג ערב שבת!', en: 'Erev Shabbat Bowling!' },
        detail: {
          he: 'ימי שישי בקיץ: משפחה בת 4 נפשות מקבלת משחק באולינג אחד, שני המבורגרים ושתי נקניקיות בלחמנייה במחיר ₪250.',
          en: 'Summer Fridays: a family of four gets one game of bowling, two hamburgers and two hot dogs for ₪250.',
        },
      },
      {
        title: { he: 'כרטיסייה', en: 'Punch card' },
        detail: {
          he: 'משחקים 10 משחקים, והמשחק ה-11 עלינו — חינם.',
          en: 'Bowl 10 games, the 11th is free.',
        },
      },
    ],
    ctas: [
      { label: { he: 'למחירון המלא', en: 'See Prices & Hours' }, action: 'prices' },
      { label: { he: 'להזמנת מסיבה', en: 'Book a Party' }, action: 'party' },
    ],
  },
  {
    id: 'vr',
    title: { he: 'זירת VR', en: 'VR Arena' },
    headline: { he: 'נכנסים לתוך המשחק, ביחד.', en: 'Step inside the game, together.' },
    // STRICT BRIEF COMPLIANCE: shared virtual gameplay/missions only; no same-room positioning; no exclusivity claim.
    shortDesc: {
      he: 'משחק מציאות מדומה משותף עם החברים שלכם.',
      en: 'A shared virtual-reality game you play with your friends.',
    },
    fullDesc: {
      he: 'זירת ה-VR ל-6 שחקנים לוקחת אתכם ואת החברים לעולמות וירטואליים סוחפים למשימות שיתופיות, קרבות ראש-בראש והרפתקאות צוות. חברתי כמו באולינג וקולנועי כמו סרט.',
      en: "Our 6-player VR arena brings you and your friends into immersive virtual worlds for cooperative missions, head-to-head battles and team adventures. It's as social as bowling and as cinematic as a blockbuster.",
    },
    priceTag: { he: '₪45 למשחק / ₪110 ל-3', en: '₪45 / 1 game · ₪110 / 3' },
    image: MEDIA.vrLodge,
    secondaryImage: MEDIA.twilightPortal,
    accentKind: 'vr',
    specs: [
      { label: { he: 'משך משחק', en: 'Duration' }, value: { he: '15 דקות', en: '15 min' } },
      { label: { he: 'משתתפים', en: 'Players' }, value: { he: 'עד 6', en: 'Up to 6' } },
      { label: { he: 'גילאים', en: 'Ages' }, value: { he: '8–99', en: '8–99' } },
    ],
    highlights: [
      {
        title: { he: 'משימות שיתופיות', en: 'Cooperative Missions' },
        detail: {
          he: 'הצילו את המשימה כצוות בתוך הרפתקאות וירטואליות מתוזמנות ועתירות אקשן.',
          en: 'Work through story-driven virtual missions together, communicating and adapting every move.',
        },
      },
      {
        title: { he: 'קרבות ראש-בראש', en: 'Head-to-Head Battles' },
        detail: {
          he: 'תחרויות קצביות והרפתקאות צוות שמחזיקות את כולם מעורבים מההתחלה ועד הסוף.',
          en: 'Fast-paced competitive modes and team adventures built for bragging rights.',
        },
      },
      {
        title: { he: 'גמיש לכל גיל', en: 'Ages 8 to 99' },
        detail: {
          he: 'משחק של 15 דקות שמתאים למשפחות, בני נוער, ימי הולדת ויציאות צוות.',
          en: '15-minute rounds that fit families, teens, birthday groups and outings.',
        },
      },
    ],
    ctas: [
      { label: { he: 'הזמנת סשן', en: 'Book a session' }, action: 'book' },
      { label: { he: 'הוספת VR למסיבה', en: 'Add VR to a party' }, action: 'party' },
    ],
  },
  {
    id: 'lasertag',
    title: { he: 'לייזר טאג', en: 'Laser Tag' },
    headline: { he: 'עולים על וסט. מתארגנים. מאירים את הזירה.', en: 'Suit up. Team up. Light it up.' },
    shortDesc: {
      he: 'שתי קומות, מחסה אמיתי ומעל 17 מצבי משחק — עד 24 שחקנים בבת אחת.',
      en: 'Two levels, real cover, and over 17 game modes for up to 24 players at a time.',
    },
    fullDesc: {
      he: 'זירת הלייזר טאג המעוצבת שלנו מצוידת בווסטים מקצועיים, פייזרים וניקוד אלקטרוני. הפעילות המושלמת לימי הולדת לגילאי 8–14, אהובה על נוער ומבוגרים, ומגבשת משרדים ויחידות צה״ל. לא צריך לנסוע שעה כדי לשחק.',
      en: "Our themed laser tag arena has professional vests, phasers and electronic scoring. It's the best birthday activity there is for ages 8 to 14, a favorite with teens and young adults, and a team-builder for offices and IDF units. No more driving an hour to play.",
    },
    priceTag: { he: '₪45 למשחק / ₪110 ל-3', en: '₪45 / 1 game · ₪110 / 3' },
    image: MEDIA.laserWestern,
    secondaryImage: MEDIA.laserMezzanine,
    accentKind: 'lasertag',
    specs: [
      { label: { he: 'משך משחק', en: 'Duration' }, value: { he: '30 דקות', en: '30 min' } },
      { label: { he: 'משתתפים', en: 'Players' }, value: { he: 'עד 24', en: 'Up to 24' } },
      { label: { he: 'גיל / גובה', en: 'Age / Height' }, value: { he: '6–99 · 120 ס״מ+', en: '6–99 · 120 cm+' } },
    ],
    highlights: [
      {
        title: { he: 'מעל 17 מצבי משחק', en: 'Over 17 Game Modes' },
        detail: {
          he: 'חיסול סולו, קבוצות, תפיסת הדגל, זומבים, ערפדים, מפקדים ועוד רבים!',
          en: 'Solo elimination, teams, capture the flag, zombies, vampires, commanders, and many more!',
        },
      },
      {
        title: { he: 'זירה דו-קומתית אמיתית', en: 'Two Levels & Real Cover' },
        detail: {
          he: 'שתי קומות מעץ ואבן בזלת עם נקודות תצפית ומחסה אמיתי לטקטיקה צוותית.',
          en: 'Two levels of themed timber and stone walls for tactical play.',
        },
      },
      {
        title: { he: 'טורנירים וליגות', en: 'Tournaments & Leagues' },
        detail: {
          he: 'שאלו אותנו על ערבי טורניר קבוצתיים, ליגות וגיבושי יחידות ומשרדים.',
          en: 'Ask about tournaments, leagues, corporate days and IDF unit outings.',
        },
      },
    ],
    ctas: [
      { label: { he: 'הזמנת משחק', en: 'Book a game' }, action: 'book' },
      { label: { he: 'הוספה למסיבה', en: 'Add laser tag to a party' }, action: 'party' },
      { label: { he: 'טורנירים וליגות', en: 'Ask about tournaments' }, action: 'contact' },
    ],
  },
  {
    id: 'food',
    title: { he: 'אוכל ובר', en: 'Food & Bar' },
    headline: { he: 'אוכל כשר שנועד לשיתוף.', en: 'Kosher food made for sharing.' },
    shortDesc: {
      he: 'מטבח בשרי גלאט כשר (בהשגחת מועצה דתית גולן) — במתחם הישיבה או ישר למסלול.',
      en: 'Glatt kosher meat kitchen (certified by Moatza Datit Golan) in dining or straight to your lane.',
    },
    fullDesc: {
      he: 'המטבח הבשרי גלאט כשר שלנו (בהשגחת המועצה הדתית גולן) מגיש את האוכל שבאמת רוצים בערב יציאה, בפינת הישיבה או ישר אל מסלול הבאולינג. המבוגרים יכולים ליהנות מבירה ויין בבר.',
      en: 'Our Glatt kosher meat kitchen (certified by Moatza Datit Golan) serves the food you actually want on a night out, in our dining area or delivered right to your lane. Adults can enjoy beer and wine at the bar.',
    },
    priceTag: { he: 'כשר גלאט · בירה ויין', en: 'Glatt Kosher · Beer & Wine' },
    image: MEDIA.kosherFries,
    secondaryImage: MEDIA.friendsDining,
    accentKind: 'olive',
    specs: [
      { label: { he: 'כשרות', en: 'Kashrut' }, value: { he: 'גלאט · מועצה דתית גולן', en: 'Glatt · Moatza Datit Golan' } },
      { label: { he: 'שירות', en: 'Service' }, value: { he: 'ישיבה / למסלול', en: 'Dining / To your lane' } },
      { label: { he: 'הבר', en: 'Bar' }, value: { he: 'בירה ויין \u2066₪28–33\u2069', en: 'Beer & wine ₪28–33' } },
    ],
    highlights: [
      {
        title: { he: 'מנות עיקריות מהגריל', en: 'Main Items' },
        detail: {
          he: 'המבורגר 200 גרם (₪55 / ₪60 עם תוספת), נקניקייה בלחמנייה (₪35), שניצלונים (₪45).',
          en: '200g hamburger (₪55 / ₪60 with side), hot dog & fries/onion rings (₪35), shnitzelonim (₪45).',
        },
      },
      {
        title: { he: 'נשנושים ושתייה לכולם', en: 'Sides, Snacks & Drinks' },
        detail: {
          he: 'צ׳יפס או טבעות בצל (₪15), פופקורן (₪10), שייקים (₪30), ברד (₪10), שתייה קלה (₪7–15).',
          en: 'Fries or onion rings (₪15), popcorn (₪10), smoothies (₪30), icees (₪10), soft drinks (₪7–15).',
        },
      },
    ],
    ctas: [{ label: { he: 'לתפריט המלא', en: 'View Full Menu' }, action: 'menu' }],
  },
];

export const HOME_QUICK_PRICES = [
  {
    activity: { he: 'באולינג, למשחק לאדם', en: 'Bowling, per game per person' },
    detail: { he: 'נעליים כלולות — ₪40 שיא / ₪35 שפל', en: 'Shoes included — ₪40 peak / ₪35 off-peak' },
  },
  {
    activity: { he: 'זירת VR, משחק של 15 דקות', en: 'VR Arena, one 15-minute game' },
    detail: { he: 'עד 6 שחקנים — ₪45 לאדם', en: 'Up to 6 players — ₪45 per person' },
  },
  {
    activity: { he: 'לייזר טאג, משחק של 30 דקות', en: 'Laser Tag, one 30-minute game' },
    detail: { he: 'עד 24 שחקנים — ₪45 לאדם', en: 'Up to 24 players — ₪45 per person' },
  },
  {
    activity: { he: 'לייזר טאג, 3 משחקים', en: 'Laser Tag, 3 games' },
    detail: { he: '₪110 לאדם', en: '₪110 per person' },
  },
];

export const FULL_PRICES = [
  {
    activity: { he: 'באולינג, למשחק לאדם (נעליים כלולות)', en: 'Bowling, per game per person (shoes included)' },
    price: { he: '₪40 שיא / ₪35 שפל', en: '₪40 peak / ₪35 off-peak' },
  },
  {
    activity: { he: '3 שעות Power Play! (א׳–ה׳ 13:00–16:00)', en: '3-Hour Power Play! (Sun–Thu 1:00–4:00 PM)' },
    price: { he: '₪80 לאדם', en: '₪80 per person' },
  },
  {
    activity: { he: 'זירת VR, משחק אחד (15 דקות)', en: 'VR Arena, one 15-minute game' },
    price: { he: '₪45 לאדם', en: '₪45 per person' },
  },
  {
    activity: { he: 'זירת VR, 3 משחקים', en: 'VR Arena, 3 games' },
    price: { he: '₪110 לאדם', en: '₪110 per person' },
  },
  {
    activity: { he: 'לייזר טאג, משחק אחד (30 דקות)', en: 'Laser Tag, one 30-minute game' },
    price: { he: '₪45 לאדם', en: '₪45 per person' },
  },
  {
    activity: { he: 'לייזר טאג, 3 משחקים', en: 'Laser Tag, 3 games' },
    price: { he: '₪110 לאדם', en: '₪110 per person' },
  },
];

export const OPENING_HOURS = [
  {
    day: { he: 'ראשון עד רביעי', en: 'Sunday to Wednesday' },
    hours: { he: '13:00 עד 23:00', en: '1:00 PM to 11:00 PM' },
  },
  {
    day: { he: 'חמישי', en: 'Thursday' },
    hours: { he: '13:00 עד 01:00', en: '1:00 PM to 1:00 AM' },
  },
  {
    day: { he: 'שישי', en: 'Friday' },
    hours: { he: 'קיץ: 10:00–14:00 | חורף: סגור', en: 'Summer: 10:00 AM to 2:00 PM | Winter: closed' },
  },
  {
    day: { he: 'שבת / מוצ״ש', en: 'Saturday' },
    hours: {
      he: 'קיץ: סגור | חורף: משעתיים אחרי שקיעה עד 01:00',
      en: 'Summer: closed | Winter: from 2 hours after sunset to 1:00 AM',
    },
  },
];

export const MENU_MAINS: MenuItemRow[] = [
  { name: { he: 'נקניקייה בלחמנייה עם צ׳יפס או טבעות בצל', en: 'Hot dog with fries or onion rings' }, price: '₪35' },
  { name: { he: 'המבורגר, 200 גרם', en: 'Hamburger, 200g' }, price: '₪55' },
  { name: { he: 'המבורגר עם צ׳יפס או טבעות בצל', en: 'Hamburger with fries or onion rings' }, price: '₪60' },
  { name: { he: 'שניצלונים עם צ׳יפס או טבעות בצל', en: 'Shnitzelonim with fries or onion rings' }, price: '₪45' },
];

export const MENU_SIDES: MenuItemRow[] = [
  { name: { he: 'צ׳יפס או טבעות בצל', en: 'French fries or onion rings' }, price: '₪15' },
  { name: { he: 'פופקורן', en: 'Popcorn' }, price: '₪10' },
  { name: { he: 'שייקים', en: 'Smoothies' }, price: '₪30' },
  { name: { he: 'ברד', en: 'Icees' }, price: '₪10' },
  { name: { he: 'שתייה קלה', en: 'Soft drinks' }, price: '₪7–15' },
  { name: { he: 'בירה ויין', en: 'Beer and wine' }, price: '₪28–33' },
];

export interface PartyPackage {
  id: 'birthday' | 'barmitzvah' | 'corporate';
  title: BilingualText;
  duration: BilingualText;
  capacity: BilingualText;
  basePrice: number;
  addonLabel: BilingualText;
  addonPrice: number;
  included: BilingualText[];
  image: GalleryItem;
}

export const PARTY_PACKAGES: PartyPackage[] = [
  {
    id: 'birthday',
    title: { he: 'מסיבת יום הולדת', en: 'Birthday Party' },
    duration: { he: 'שעתיים', en: '2 hours' },
    capacity: { he: 'עד 20 ילדים', en: 'Up to 20 children' },
    basePrice: 2000,
    addonLabel: { he: 'הוספת משחק לייזר טאג לקבוצה', en: 'Add a laser tag game for the group' },
    addonPrice: 700,
    included: [
      { he: 'שעה של באולינג', en: '1 hour of bowling' },
      { he: 'משחק VR אחד לכל ילד', en: 'One VR game per child' },
      { he: 'נקניקייה וצ׳יפס לכל ילד', en: 'Hot dog and fries for each child' },
      { he: 'שתייה וקישוטים באזור שמור', en: 'Drinks and decorations in your reserved area' },
    ],
    image: MEDIA.partyLoft,
  },
  {
    id: 'barmitzvah',
    title: { he: 'מסיבת בר/בת מצווה', en: 'Bar Mitzvah Party' },
    duration: { he: '5 שעות', en: '5 hours' },
    capacity: { he: 'עד 50 ילדים', en: 'Up to 50 children' },
    basePrice: 6000,
    addonLabel: { he: 'הוספת משחק לייזר טאג לקבוצה', en: 'Add a laser tag game for the group' },
    addonPrice: 1750,
    included: [
      { he: 'שעתיים של באולינג', en: '2 hours of bowling' },
      { he: 'משחק VR אחד לכל ילד', en: 'One VR game per child' },
      { he: 'המבורגר וצ׳יפס לכל ילד', en: 'Hamburger and fries for each child' },
      { he: 'שתייה וקישוטים באזור שמור', en: 'Drinks and decorations in your reserved area' },
    ],
    image: MEDIA.bowlingLodge,
  },
  {
    id: 'corporate',
    title: { he: 'אירוע חברה וצוות', en: 'Corporate Event' },
    duration: { he: 'שעתיים', en: '2 hours' },
    capacity: { he: 'עד 10 מבוגרים', en: 'Up to 10 adults' },
    basePrice: 1300,
    addonLabel: { he: 'הוספת משחק VR לקבוצה', en: 'Add a VR game for the group' },
    addonPrice: 375,
    included: [
      { he: 'שעה של באולינג', en: '1 hour of bowling' },
      { he: 'משחק לייזר טאג לכל משתתף', en: 'A laser tag game per person' },
      { he: 'המבורגר לכל משתתף', en: 'A hamburger each' },
      { he: 'שתי שתייה קלה גדולה לכל משתתף', en: 'Two large sodas each' },
    ],
    image: MEDIA.laserEntrance,
  },
];

export const MONTHS = [
  { value: '1', he: 'ינואר', en: 'January' },
  { value: '2', he: 'פברואר', en: 'February' },
  { value: '3', he: 'מרץ', en: 'March' },
  { value: '4', he: 'אפריל', en: 'April' },
  { value: '5', he: 'מאי', en: 'May' },
  { value: '6', he: 'יוני', en: 'June' },
  { value: '7', he: 'יולי', en: 'July' },
  { value: '8', he: 'אוגוסט', en: 'August' },
  { value: '9', he: 'ספטמבר', en: 'September' },
  { value: '10', he: 'אוקטובר', en: 'October' },
  { value: '11', he: 'נובמבר', en: 'November' },
  { value: '12', he: 'דצמבר', en: 'December' },
];

export const COPY = {
  langNoteHe: {
    he: 'טיוטת עברית זמנית — תוחלף בנוסח הסופי של GO.Land מתוך siteConfig.ts',
    en: '',
  },
  navMenuBtn: { he: 'תפריט', en: 'Menu' },
  navCloseBtn: { he: 'סגירה', en: 'Close' },
  navBookBtn: { he: 'בדיקת תאריך', en: 'Check a Date' },
  hero: {
    tagline: { he: 'איפה הגולנים נפגשים', en: 'Where Golanis Get Together' },
    sub: {
      he: 'לגולן יש סוף סוף מקום להיפגש. עשרה מסלולי באולינג, זירת מציאות מדומה, זירת לייזר טאג, ומטבח בשרי גלאט כשר ובר — הכל תחת קורת גג אחת בקצרין.',
      en: 'The Golan finally has a place to gather. Ten bowling lanes, a multiplayer VR arena, a laser tag arena and a Glatt kosher meat kitchen and bar, all under one roof in Katzrin.',
    },
    ctaPrimary: { he: 'להזמנת מסיבה', en: 'Book a Party' },
    ctaSecondary: { he: 'תכנון אירוע', en: 'Plan an Event' },
    ctaTertiary: { he: 'מחירים ושעות', en: 'See Prices & Hours' },
  },
  intro: {
    heading: {
      he: 'בואו כולם, יש כאן מקום לכל אחד',
      en: 'Come over, bring everyone.',
    },
    p1: {
      he: 'תביאו את הילדים אחר הצהריים באמצע השבוע. תיפגשו עם החברים במוצאי שבת. חגגו יום הולדת או בר מצווה בלי לנסוע לטבריה.',
      en: 'Bring the kids on a weekday afternoon. Meet your friends on a Saturday night. Celebrate a birthday or a bar mitzvah without driving to Tiberias.',
    },
    p2: {
      he: 'תביאו את הצוות, את הכיתה או את היחידה. לא משנה עם מי אתם מגיעים — יש כאן משהו לכל אחד מהם.',
      en: "Bring your team, your class or your unit. Whoever you're with, there's something here for every one of them.",
    },
  },
  pillars: {
    heading: { he: 'ארבע חוויות תחת קורת גג אחת', en: 'Four ways to spend the evening' },
    introLine: {
      he: 'בחרו מסלול. כולם נמצאים באותו מבנה חם, עם אותו אוכל מצוין.',
      en: 'Pick a lane. All of them are inside the same warm building, with the same great food.',
    },
    detailsBtn: { he: 'פרטים מלאים', en: 'See details' },
  },
  gallery: {
    quote: {
      he: '״הכל התחיל משאלה אחת פשוטה: האם היינו מביאים לכאן את הילדים שלנו?״',
      en: '“Every choice we make starts with one question: would we bring our own kids here?”',
    },
    quoteBy: { he: 'אלן וחנה פראזין · מייסדי GO.Land', en: 'Alan & Chana Frazin · Founders of GO.Land' },
    prev: { he: 'הקודם', en: 'Prev' },
    next: { he: 'הבא', en: 'Next' },
    illustrativeTag: { he: 'תמונה להמחשה', en: 'Illustrative preview' },
  },
  orbit: {
    heading: { he: 'נבנה על ידי שכנים, למען שכנים', en: 'Built by neighbors, for neighbors' },
    body1: {
      he: 'GO.Land הוקם על ידי אלן וחנה פראזין, תושבי הגולן הוותיקים, שרצו מקום קרוב לבית שבו המשפחה שלהם — ושלכם — יוכלו להיפגש.',
      en: 'GO.Land was founded by Alan and Chana Frazin, longtime Golan residents who wanted somewhere close to home where their own family, and yours, could get together.',
    },
    body2: {
      he: 'אנחנו מעסיקים מקומית, קונים מקומית, שומרים על מטבח גלאט כשר ושעות שומרות שבת, ותורמים 10% מתזרים המזומנים החיובי לצדקה. אנחנו בונים עבור התושבים, לא עבור תיירות חולפת.',
      en: 'We hire locally, buy locally, keep a Glatt kosher kitchen and Shabbat-observant hours, and give 10% of our positive cash flow to charity. We are building for the residents, not for transient tourism.',
    },
  },
  parties: {
    heading: { he: 'המסיבה שידברו עליה כל השנה', en: "The party they'll talk about all year." },
    sub: {
      he: 'אנחנו דואגים לבאולינג, למשחקים, לאוכל, לשתייה ולקישוטים — באזור מסיבות שמור משלכם. אתם מביאים את העוגה, מגיעים וחוגגים.',
      en: 'We handle the bowling, the games, the food, the drinks and the decorations, in your own reserved party area. You bring the birthday cake, show up, and celebrate.',
    },
    extraNote: {
      he: 'אפשר להוסיף ילדים נוספים, עוד אוכל, עוד זמן ועוד VR או לייזר טאג.',
      en: 'Extra children, more food, extra time and more VR or laser tag can all be added.',
    },
    checkDateCta: { he: 'בדיקת תאריך למסיבה', en: 'Check a Date' },
    groupsNote: {
      he: 'אנחנו מארחים גם בתי ספר, תנועות נוער, אירועי סוף שנה וארגונים מכל סוג. ספר/י לנו על הקבוצה ונבנה את אחר הצהריים סביבכם.',
      en: "We also host schools, youth movements, end-of-year events and organizations of every kind. Tell us about your group and we'll build the afternoon around it.",
    },
    sponsorTitle: { he: 'לעסקים מקומיים', en: 'For local businesses' },
    sponsorBody: {
      he: 'נותני חסות לערבי Wine & Bowl או Beer & Bowl או טורניר חודשי? פרסום על מסכי הניקוד, לוחות התפריט ושלטי הלובי. דברו איתנו על אפשרויות.',
      en: 'Sponsor a Wine & Bowl or Beer & Bowl night or a monthly tournament, or advertise on our scoring screens, menu boards and lobby signs. Contact us for options.',
    },
    soldiers: {
      title: { he: 'הערב הפנוי שלכם, מסודר.', en: 'Your evening off, sorted.' },
      body: {
        he: 'משרתים בגולן? בואו לשחק באולינג, לייזר טאג או VR, ולאכול המבורגר עם החברים. חיילים מקבלים 30% הנחה בהצגת תעודת חוגר בתוקף.',
        en: 'Serving in the Golan? Come bowl, play laser tag or VR, and grab a burger with your friends. Soldiers get 30% off with valid IDF ID.',
      },
      units: {
        he: 'ימי גיבוש ויציאות יחידה: הביאו 20 עד 50 חיילים ללייזר טאג, באולינג, VR ואוכל.',
        en: 'Unit outings and gibushim: bring 20 to 50 soldiers for laser tag, bowling, VR and food.',
      },
    },
    camps: {
      title: { he: 'בקרי חופש, מסודרים.', en: 'Holiday mornings, handled.' },
      body: {
        he: 'קייטנות באולינג וגיימינג, ימי א׳–ה׳ בין 09:00 ל-12:00, בחופש הגדול (7 שבועות), חנוכה והשבוע שלפני פסח.',
        en: 'Bowling and gaming camps, Sunday to Thursday, 9:00 AM to 12:00 PM, during summer vacation (7 weeks), Chanukah and the week before Pesach.',
      },
      details: {
        he: 'הילדים מקבלים הדרכת באולינג, זמן בזירת VR ונשנושים, בקבוצות לפי כיתה: ג׳–ד׳, ה׳–ו׳, ז׳–ח׳ וט׳–י׳ (מינימום 5 ילדים בקבוצה). ₪400 לילד לשבוע.',
        en: 'Kids get bowling instruction, VR arena time and snacks, in groups by grade: 3–4, 5–6, 7–8 and 9–10 (minimum 5 children per group). ₪400 per child per week.',
      },
    },
  },
  prices: {
    heading: { he: 'בלי הפתעות בכניסה', en: 'No surprises at the door' },
    sub: {
      he: 'כל מה שאפשר להזמין באותו יום — עם נעליים, ניקוד ושירות כלולים.',
      en: 'Everything you can book on the day, with shoes, scoring and service included.',
    },
    peakNote: {
      he: 'שעות שיא: א׳–ה׳ מ-16:00 עד סגירה, ימי שישי בבוקר בקיץ, ומוצאי שבת בחורף. שעות שפל: א׳–ה׳ בין 13:00 ל-16:00.',
      en: 'Peak hours: Sunday to Thursday from 4:00 PM to close, summer Friday mornings, and winter Saturday nights. Off-peak: Sunday to Thursday, 1:00 to 4:00 PM.',
    },
    shabbatNote: {
      he: 'אנחנו סגורים בשבת ובחגים.',
      en: 'We are closed on Shabbat and the chagim.',
    },
    kashrutNote: {
      he: 'המטבח הוא כשר גלאט בהשגחת מועצה דתית גולן.',
      en: 'The kitchen is Glatt kosher (certified by Moatza Datit Golan).',
    },
  },
  contact: {
    heading: { he: 'דברו איתנו ובואו לבקר', en: 'Say hello & find us in Katzrin' },
    sub: {
      he: 'הזמנה מקוונת למסיבות, אירועים וסשנים של VR ולייזר טאג תפעל דרך Wix Bookings עם הפתיחה. בינתיים כל טופס נשלח אל alan@go-land.co.il.',
      en: 'Online booking for parties, events and VR and laser tag sessions connects via Wix Bookings at launch. Every form here targets alan@go-land.co.il.',
    },
  },
  accessibility: {
    title: { he: 'הצהרת נגישות', en: 'Accessibility Statement' },
    body1: {
      he: 'ב-GO.Land אנחנו מחויבים להבטיח שכל משפחה, שכן ומבקר בגולן יוכלו ליהנות מהמתחם ומהאתר בצורה נוחה ומכבדת. האתר כולל תמיכה מלאה בעברית (RTL) ואנגלית (LTR), ניווט מקלדת, סימוני פוקוס ברורים, וריכוך תנועה מלא בהתאם להגדרת המערכת (prefers-reduced-motion).',
      en: 'At GO.Land we are committed to ensuring every family, neighbor and visitor in the Golan can enjoy both our Katzrin venue and this website comfortably. This site supports full Hebrew (RTL) and English (LTR) mirroring, keyboard navigation, clear focus states, and full prefers-reduced-motion adaptation.',
    },
    coordinatorLabel: {
      he: 'רכז/ת נגישות:',
      en: 'Accessibility Coordinator:',
    },
  },
};
