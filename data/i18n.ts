import { sectionCopy, type SectionCopy } from "./i18n-sections";
import { rsvpCopy, type RSVPCopy } from "./i18n-rsvp";

export const locales = ["zh-TW", "en", "th"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "zh-TW";
export const languageStorageKey = "wedding-language";

export const languageLabels = {
  "zh-TW": { name: "繁體中文", short: "繁中" },
  en: { name: "English", short: "EN" },
  th: { name: "ภาษาไทย", short: "ไทย" },
} satisfies Record<Locale, { name: string; short: string }>;

type Venue = { englishName: string; floor: number; banquetHall: string };

export type Dictionary = SectionCopy & {
  rsvp: RSVPCopy;
  language: string;
  invitation: { title: string; greeting: string; message: string; open: string };
  hero: { ceremony: string; venue: (venue: Venue) => string; greeting: string; message: string };
};

const ordinals = new Intl.PluralRules("en", { type: "ordinal" });
const suffixes = { zero: "th", one: "st", two: "nd", few: "rd", many: "th", other: "th" };

function englishOrdinal(value: number): string {
  return `${value}${suffixes[ordinals.select(value)]}`;
}

export const dictionaries = {
  "zh-TW": {
    ...sectionCopy["zh-TW"],
    rsvp: rsvpCopy["zh-TW"],
    language: "選擇語言",
    invitation: {
      title: "婚禮喜帖",
      greeting: "誠摯邀請您，",
      message: "與我們一同分享這份喜悅。",
      open: "開啟喜帖",
    },
    hero: {
      ceremony: "文定儀式與家宴",
      venue: ({ englishName, floor, banquetHall }) => `${englishName}｜${floor}樓 ${banquetHall}`,
      greeting: "謝謝你們陪伴我們走到人生重要的一天，",
      message: "期待與你們一起分享這份喜悅。",
    },
  },
  en: {
    ...sectionCopy.en,
    rsvp: rsvpCopy.en,
    language: "Choose language",
    invitation: {
      title: "Wedding invitation",
      greeting: "You are warmly invited",
      message: "to share in our joy.",
      open: "Open Invitation",
    },
    hero: {
      ceremony: "Engagement Ceremony & Family Banquet",
      venue: ({ englishName, floor, banquetHall }) =>
        `${englishName} | ${englishOrdinal(floor)} Floor｜${banquetHall}`,
      greeting: "Thank you for being part of our journey to this special day.",
      message: "We look forward to sharing our joy with you.",
    },
  },
  th: {
    ...sectionCopy.th,
    rsvp: rsvpCopy.th,
    language: "เลือกภาษา",
    invitation: {
      title: "การ์ดเชิญงานแต่งงาน",
      greeting: "ขอเรียนเชิญด้วยความยินดี",
      message: "มาร่วมแบ่งปันความสุขกับเรา",
      open: "เปิดการ์ดเชิญ",
    },
    hero: {
      ceremony: "พิธีหมั้นและงานเลี้ยงครอบครัว",
      venue: ({ floor, banquetHall }) => `โรงแรมไทเป แมริออท | ชั้น ${floor} ห้องจัดเลี้ยง ${banquetHall}`,
      greeting: "ขอบคุณที่อยู่เคียงข้างเราตลอดเส้นทางจนถึงวันสำคัญนี้",
      message: "เราตั้งตารอที่จะได้แบ่งปันความสุขนี้กับทุกคน",
    },
  },
} satisfies Record<Locale, Dictionary>;

export function formatCopy(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    if (key === "ordinalFloor" && typeof values.floor === "number") {
      return englishOrdinal(values.floor);
    }
    return String(values[key] ?? match);
  });
}

export function readLocale(search: string, readPreference: () => string | null): Locale {
  const requested = new URLSearchParams(search).get("lang");
  const fromUrl = locales.find((locale) => locale === requested);
  if (fromUrl) return fromUrl;

  try {
    const saved = readPreference();
    return locales.find((locale) => locale === saved) ?? defaultLocale;
  } catch {
    return defaultLocale;
  }
}

export function saveLocale(locale: Locale, browser: Pick<Window, "localStorage" | "location" | "history">) {
  try {
    browser.localStorage.setItem(languageStorageKey, locale);
  } catch {
    // Private or restricted browsing can disable storage.
  }

  const url = new URL(browser.location.href);
  url.searchParams.set("lang", locale);
  browser.history.replaceState(null, "", url);
}

// Only hide localized copy while the client resolves a non-default preference.
export const languageBootstrap = `(()=>{const allowed=${JSON.stringify(locales)},fallback=${JSON.stringify(defaultLocale)};
let locale=new URLSearchParams(location.search).get("lang");
if(!allowed.includes(locale)){try{locale=localStorage.getItem(${JSON.stringify(languageStorageKey)})}catch{}}
if(allowed.includes(locale)&&locale!==fallback){const root=document.documentElement;
root.lang=locale;root.setAttribute("data-language-pending","");
setTimeout(()=>{if(root.hasAttribute("data-language-pending")){root.lang=fallback;root.removeAttribute("data-language-pending")}},2500)}
})();`;
