const weddingDate = "2027-01-17";
const ceremonyTime = "15:30";

export const weddingInfo = {
  couple: {
    groom: "Jonathan",
    groomChineseName: "鞠之浩",
    bride: "Ramita",
    brideChineseName: "謝維玲",
  },
  date: weddingDate.replaceAll("-", " / "),
  storyDate: weddingDate.replaceAll("-", "."),
  englishDate: new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(weddingDate)),
  ceremonyTime,
  ceremonyStartsAt: `${weddingDate}T${ceremonyTime}:00+08:00`,
  dinnerTime: "18:30",
  venue: {
    name: "台北萬豪酒店",
    englishName: "Taipei Marriott Hotel",
    floor: 21,
    banquetHall: "御廳",
    address: "台北市中山區樂群二路 199 號",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Taipei+Marriott+Hotel%2C+No.+199+Lequn+2nd+Road%2C+Zhongshan+District%2C+Taipei&query_place_id=ChIJKanLVw2sQjQRit_tnMKZm6Q",
    embedUrl:
      "https://www.google.com/maps?cid=11861243104745873290&output=embed",
  },
};

export const galleryImages = [
  "/gallery/ZAC04660-2.jpg",
  "/gallery/ZAC04932-2.jpg",
  "/gallery/ZAC05114-2.jpg",
  "/gallery/ZAC05020-3.jpg",
  "/gallery/ZAC04721-2.jpg",
  "/gallery/ZAC04908-2.jpg",
  "/gallery/ZAC05064-2.jpg",
  "/gallery/ZAC05095-3.jpg",
];

export const weddingTimeline = [
  {
    time: weddingInfo.ceremonyTime,
    icon: "囍",
    title: "文定儀式",
    description: "於 21 樓御廳舉行文定儀式，邀請親友一同見證我們重要的時刻。",
    color: "rose",
  },
  {
    time: weddingInfo.dinnerTime,
    icon: "🍽️",
    title: "家宴",
    description: "與家人好友共享晚宴，在溫馨氛圍中一起留下美好的回憶。",
    color: "amber",
  },
];
