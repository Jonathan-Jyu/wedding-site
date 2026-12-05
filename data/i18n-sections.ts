import type { Locale } from "./i18n";
import type { Story } from "./story";
import type { weddingTimeline } from "./wedding";

type Heading = { eyebrow: string; title: string };
type StoryCopy = { title: string; description: string };

export type SectionCopy = {
  gallery: { label: string; photo: string; unavailable: string; unavailableAlt: string };
  story: Heading & { unavailable: string; items: Record<Story["id"], StoryCopy> };
  timeline: Heading & { intro: string; introEnd: string } & Record<(typeof weddingTimeline)[number]["id"], StoryCopy>;
  location: Heading & Record<"hotel" | "room" | "mapTitle" | "addressLabel" | "transport" | "metro" | "parking" | "maps", string>;
  footer: Heading & Record<"thanks" | "thanksEnd" | "quote" | "quoteEnd", string>;
};

export const sectionCopy = {
  "zh-TW": {
    gallery: {
      label: "婚紗相簿",
      photo: "婚紗照 {number}／{total}",
      unavailable: "照片暫時無法顯示",
      unavailableAlt: "{photo}暫時無法顯示",
    },
    story: {
      eyebrow: "OUR STORY",
      title: "我們的故事",
      unavailable: "{photo}的照片暫時無法顯示",
      items: {
        dating: {
          title: "交往",
          description: "從一碗豆花開始的緣分，一次幫媽媽化妝的相遇，短短兩個禮拜的認識，我們卻很確定彼此就是想一起走下去的人。",
        },
        proposal: {
          title: "求婚",
          description: "在交往滿五週年後，在最摯愛的朋友見證下，我們許下了未來的承諾。謝謝一路以來的陪伴與支持，也謝謝妳願意成為我人生最重要的另一半。",
        },
        marriage: {
          title: "結婚",
          description: "經過一路的陪伴與成長，我們決定攜手走進人生下一個階段。未來的日子裡，也請大家繼續多多指教，與我們一起分享更多幸福與喜悅。",
        },
      },
    },
    timeline: {
      eyebrow: "WEDDING TIMELINE",
      title: "婚禮時光",
      intro: "在這一天，",
      introEnd: "我們將與最重要的人一起分享幸福與喜悅。",
      ceremony: {
        title: "文定儀式",
        description: "於 {floor} 樓{hall}舉行文定儀式，邀請親友一同見證我們重要的時刻。",
      },
      dinner: {
        title: "家宴",
        description: "與家人好友共享晚宴，在溫馨氛圍中一起留下美好的回憶。",
      },
    },
    location: {
      eyebrow: "LOCATION",
      title: "交通地點",
      hotel: "{name}",
      room: "{floor} 樓｜{hall}",
      mapTitle: "{name}地圖",
      addressLabel: "地址",
      transport: "交通方式",
      metro: "🚇 捷運：劍南路站 步行約 10 分鐘",
      parking: "🅿️ 停車：飯店地下停車場（停滿為止）",
      maps: "開啟 Google Maps →",
    },
    footer: {
      eyebrow: "THANK YOU",
      title: "With Love",
      thanks: "Thank you for being part of our journey,",
      thanksEnd: "for every moment of love, laughter, and kindness along the way.",
      quote: "\"With you, every ordinary moment",
      quoteEnd: "becomes something unforgettable.\"",
    },
  },
  en: {
    gallery: {
      label: "Wedding photo gallery",
      photo: "Wedding photo {number} of {total}",
      unavailable: "Photo temporarily unavailable",
      unavailableAlt: "{photo} is temporarily unavailable",
    },
    story: {
      eyebrow: "OUR STORY",
      title: "Our story",
      unavailable: "The photo for {photo} is temporarily unavailable",
      items: {
        dating: {
          title: "Our Beginning",
          description: "It all began with tofu pudding and a chance to help Mom with her makeup. After just two weeks, we knew we had found the one we wanted to spend our lives with.",
        },
        proposal: {
          title: "The Proposal",
          description: "After five wonderful years together, we made a promise to share a lifetime. Thank you for always being by my side and for choosing to spend your life with me.",
        },
        marriage: {
          title: "Our Forever",
          description: "Hand in hand, we begin a new chapter of our lives. We look forward to sharing many more beautiful moments with you.",
        },
      },
    },
    timeline: {
      eyebrow: "WEDDING TIMELINE",
      title: "Our Wedding Timeline",
      intro: "A special day to share our joy with you,",
      introEnd: "the people who mean so much to us.",
      ceremony: {
        title: "Engagement Ceremony",
        description: "Join us at {hall} on the {ordinalFloor} floor as we celebrate this special moment together.",
      },
      dinner: {
        title: "Family Banquet",
        description: "An evening of good food, laughter, and beautiful memories with our loved ones.",
      },
    },
    location: {
      eyebrow: "LOCATION",
      title: "Wedding Venue",
      hotel: "{englishName}",
      room: "{ordinalFloor} Floor｜{hall}",
      mapTitle: "Map of {englishName}",
      addressLabel: "Address",
      transport: "Getting Here",
      metro: "🚇 MRT: A 10-minute walk from Jiannan Road Station",
      parking: "🅿️ Parking: Underground hotel parking (limited spaces)",
      maps: "Open in Google Maps →",
    },
    footer: {
      eyebrow: "THANK YOU",
      title: "With Love",
      thanks: "Thank you for being part of our journey,",
      thanksEnd: "for every moment of love, laughter, and kindness along the way.",
      quote: "\"With you, every ordinary moment",
      quoteEnd: "becomes something unforgettable.\"",
    },
  },
  th: {
    gallery: {
      label: "อัลบั้มภาพงานแต่งงาน",
      photo: "ภาพงานแต่งงานที่ {number} จาก {total} ภาพ",
      unavailable: "ไม่สามารถแสดงภาพได้ในขณะนี้",
      unavailableAlt: "ไม่สามารถแสดง{photo}ได้ในขณะนี้",
    },
    story: {
      eyebrow: "เรื่องราวของเรา",
      title: "เส้นทางความรักของเรา",
      unavailable: "ไม่สามารถแสดงภาพช่วง{photo}ได้ในขณะนี้",
      items: {
        dating: {
          title: "จุดเริ่มต้นของเรา",
          description: "เรื่องราวของเราเริ่มต้นจากเต้าฮวยและโอกาสที่ได้ช่วยคุณแม่แต่งหน้า หลังจากรู้จักกันเพียงสองสัปดาห์ เราก็รู้ว่าเราได้พบคนที่อยากใช้ชีวิตร่วมกันไปตลอด",
        },
        proposal: {
          title: "คำขอแต่งงาน",
          description: "หลังจากห้าปีอันแสนพิเศษที่เราได้ใช้ร่วมกัน เราได้ให้คำมั่นว่าจะใช้ชีวิตเคียงข้างกันตลอดไป ขอบคุณที่อยู่เคียงข้างกันเสมอ และขอบคุณที่เลือกจะใช้ชีวิตร่วมกับผม",
        },
        marriage: {
          title: "รักของเราตลอดไป",
          description: "เราจับมือกันก้าวเข้าสู่บทใหม่ของชีวิต และหวังว่าจะได้แบ่งปันช่วงเวลาดี ๆ อีกมากมายกับทุกคน",
        },
      },
    },
    timeline: {
      eyebrow: "กำหนดการ",
      title: "กำหนดการวันแต่งงาน",
      intro: "วันพิเศษที่เราจะได้แบ่งปันความสุข",
      introEnd: "กับทุกคนที่มีความหมายต่อเรา",
      ceremony: {
        title: "พิธีหมั้น",
        description: "ขอเชิญร่วมเป็นสักขีพยานในช่วงเวลาพิเศษของเรา ณ ห้องจัดเลี้ยง {hall} ชั้น {floor}",
      },
      dinner: {
        title: "งานเลี้ยงครอบครัว",
        description: "ร่วมรับประทานอาหารค่ำ แบ่งปันรอยยิ้ม และเก็บความทรงจำดี ๆ กับคนที่เรารัก",
      },
    },
    location: {
      eyebrow: "สถานที่จัดงาน",
      title: "สถานที่จัดงานแต่งงาน",
      hotel: "โรงแรมไทเป แมริออท",
      room: "ชั้น {floor} | ห้องจัดเลี้ยง {hall}",
      mapTitle: "แผนที่โรงแรมไทเป แมริออท",
      addressLabel: "ที่อยู่",
      transport: "การเดินทาง",
      metro: "🚇 รถไฟฟ้า MRT: เดินประมาณ 10 นาทีจากสถานี Jiannan Road",
      parking: "🅿️ ที่จอดรถ: ลานจอดรถใต้ดินของโรงแรม (มีจำนวนจำกัด)",
      maps: "เปิดใน Google Maps →",
    },
    footer: {
      eyebrow: "ขอบคุณ",
      title: "ด้วยรัก",
      thanks: "ขอบคุณที่เป็นส่วนหนึ่งในเส้นทางของเรา",
      thanksEnd: "และสำหรับทุกช่วงเวลาที่เต็มไปด้วยความรัก เสียงหัวเราะ และน้ำใจ",
      quote: "“เมื่อมีคุณอยู่ด้วย ทุกช่วงเวลาธรรมดา",
      quoteEnd: "กลายเป็นความทรงจำที่ไม่มีวันลืม”",
    },
  },
} satisfies Record<Locale, SectionCopy>;
