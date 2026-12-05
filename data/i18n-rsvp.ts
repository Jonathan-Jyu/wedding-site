import { RSVP_ERRORS, RSVP_NETWORK_ERROR, RSVP_VALIDATION_MESSAGES, type RSVPErrorCode } from "../lib/rsvp-errors";
import type { Locale } from "./i18n";

type ValidationKey = keyof typeof RSVP_VALIDATION_MESSAGES;
type TextField =
  "eyebrow" | "title" | "intro" | "introEnd" | "name" |
  "nameHint" | "phone" | "phoneHint" | "attendance" | "yes" |
  "yesNote" | "no" | "noNote" | "guests" | "includesSelf" |
  "vegetarian" | "children" | "decrease" | "increase" | "message" |
  "messageHint" | "sending" | "submit" | "thanks" | "success" |
  "successIntro" | "successEnd" | "another" | "confirm" | "network" |
  "unexpected" | "retry" | "previous" | "separator";

export type RSVPCopy = Record<TextField, string> & {
  validation: Record<ValidationKey, string>;
  errors: Record<RSVPErrorCode, string>;
};

const errorCodes = Object.keys(RSVP_ERRORS) as RSVPErrorCode[];
const validationKeys = Object.keys(RSVP_VALIDATION_MESSAGES) as ValidationKey[];
const canonicalErrors = Object.fromEntries(errorCodes.map(code => [code, RSVP_ERRORS[code].message])) as RSVPCopy["errors"];

export const rsvpCopy = {
  "zh-TW": {
    eyebrow: "RSVP",
    title: "期待與你們相見",
    intro: "請留下您的回覆，",
    introEnd: "讓我們為這一天準備最合適的安排。",
    name: "怎麼稱呼您？",
    nameHint: "請留下您的姓名",
    phone: "聯絡電話",
    phoneHint: "例如：0912-345-678",
    attendance: "是否出席家宴",
    yes: "❤️ 要，我要去",
    yesNote: "期待與新人一起分享喜悅",
    no: "😢 抱歉，已有安排無法出席",
    noNote: "送上祝福，我們也會收到",
    guests: "一起出席的人數",
    includesSelf: "包含您自己",
    vegetarian: "需要素食的人數",
    children: "需要兒童座椅 / 餐具的人數",
    decrease: "減少{label}",
    increase: "增加{label}",
    message: "想說的話",
    messageHint: "留下您的祝福或備註",
    sending: "送出中...",
    submit: "送出回覆 ♡",
    thanks: "THANK YOU",
    success: "我們已收到您的回覆",
    successIntro: "謝謝您的回覆，",
    successEnd: "期待在婚禮當天與您相見。",
    another: "填寫另一份回覆",
    confirm: "前一次回覆可能已成功送出。確定要再送出一份回覆嗎？",
    validation: RSVP_VALIDATION_MESSAGES,
    errors: canonicalErrors,
    network: "連線中斷或等候逾時。",
    unexpected: "收到非預期的回應。",
    retry: "建議至少等 {seconds} 秒。",
    previous: "前一次回覆可能已成功送出，請先與我們確認。",
    separator: "",
  },
  en: {
    eyebrow: "RSVP",
    title: "We Can't Wait to See You!",
    intro: "Please let us know if you can join us.",
    introEnd: "We'd love to celebrate with you!",
    name: "Your Name",
    nameHint: "Enter your name",
    phone: "Phone Number",
    phoneHint: "e.g. 0912-345-678",
    attendance: "Will you be joining us?",
    yes: "❤️ Joyfully Accept",
    yesNote: "Can't wait to celebrate with you!",
    no: "😢 Regretfully Decline",
    noNote: "Sending love and best wishes.",
    guests: "Number of Guests",
    includesSelf: "Including yourself",
    vegetarian: "Vegetarian Guests",
    children: "Children",
    decrease: "Decrease: {label}",
    increase: "Increase: {label}",
    message: "Leave a Message",
    messageHint: "Share your wishes or leave us a note",
    sending: "Sending…",
    submit: "Submit RSVP ♡",
    thanks: "THANK YOU",
    success: "We’ve received your RSVP",
    successIntro: "Thank you for your reply.",
    successEnd: "We look forward to seeing you on our wedding day.",
    another: "Send another RSVP",
    confirm: "Your previous reply may already have been sent. Are you sure you want to send another one?",
    validation: {
      payload: "Please provide valid RSVP details.",
      name: "Please enter your name (up to 100 characters).",
      phone: "Please enter a valid contact number (up to 32 characters).",
      attending: "Please tell us whether you’ll attend.",
      guests: "Please enter a whole number from 1 to 10.",
      declining: "If you’re not attending, the number of guests must be 0.",
      vegetarian: "Please enter a valid number of vegetarian meals.",
      vegetarianLimit: "The number of vegetarian meals cannot exceed the number of guests attending. Please check again.",
      children: "Please enter a valid number of children.",
      childrenLimit: "The number of children cannot exceed the number of guests attending. Please check again.",
      message: "Please enter a text note of up to 2,000 characters.",
    },
    errors: {
      RSVP_INVALID_JSON: "Something is wrong with the format of your reply. Please check it and try again.",
      RSVP_VALIDATION_ERROR: "Please check that your details are correct.",
      RSVP_PAYLOAD_TOO_LARGE: "Your reply is too long. Please shorten it and try again.",
      RSVP_UNSUPPORTED_MEDIA_TYPE: "Something is wrong with the format of your reply. Please refresh the page and try again.",
      RSVP_RATE_LIMITED: "You’ve sent too many replies in a short time. Please wait a little and try again.",
      RSVP_CONFIGURATION_ERROR: "We couldn’t send your reply right now. Please try again later.",
      RSVP_SUBMISSION_FAILED: "We couldn’t send your reply right now. Please try again later.",
      RSVP_SUBMISSION_UNCERTAIN: "We couldn’t confirm whether your reply was sent. Please check with us first to avoid sending it twice.",
    },
    network: "The connection was interrupted or timed out.",
    unexpected: "We received an unexpected response.",
    retry: "Please wait at least {seconds} seconds.",
    previous: "Your previous reply may already have been sent. Please check with us first.",
    separator: " ",
  },
  th: {
    eyebrow: "ตอบรับคำเชิญ",
    title: "เราตั้งตารอที่จะได้พบทุกคน",
    intro: "โปรดแจ้งให้เราทราบว่าคุณสามารถมาร่วมงานได้หรือไม่",
    introEnd: "เราอยากร่วมฉลองวันพิเศษนี้กับทุกคน",
    name: "ชื่อของคุณ",
    nameHint: "กรุณากรอกชื่อของคุณ",
    phone: "เบอร์โทรศัพท์",
    phoneHint: "เช่น 0912-345-678",
    attendance: "คุณจะมาร่วมงานกับเราไหม",
    yes: "❤️ ยินดีเข้าร่วมงาน",
    yesNote: "ตั้งตารอที่จะได้ร่วมฉลองกับทั้งคู่",
    no: "😢 ขออภัยที่ไม่สามารถเข้าร่วมงานได้",
    noNote: "ขอส่งความรักและคำอวยพรให้ทั้งคู่",
    guests: "จำนวนผู้เข้าร่วมงาน",
    includesSelf: "รวมตัวคุณด้วย",
    vegetarian: "จำนวนผู้รับประทานอาหารมังสวิรัติ",
    children: "จำนวนเด็ก",
    decrease: "ลดจำนวน: {label}",
    increase: "เพิ่มจำนวน: {label}",
    message: "ฝากข้อความ",
    messageHint: "ฝากคำอวยพรหรือข้อความถึงเรา",
    sending: "กำลังส่ง…",
    submit: "ส่งคำตอบ ♡",
    thanks: "ขอบคุณ",
    success: "เราได้รับคำตอบของคุณแล้ว",
    successIntro: "ขอบคุณที่ตอบกลับ",
    successEnd: "เราหวังว่าจะได้พบคุณในวันแต่งงาน",
    another: "ส่งคำตอบอีกครั้ง",
    confirm: "คำตอบก่อนหน้าอาจส่งสำเร็จแล้ว คุณแน่ใจหรือไม่ว่าต้องการส่งอีกครั้ง?",
    validation: {
      payload: "กรุณากรอกข้อมูลตอบรับให้ถูกต้อง",
      name: "กรุณาระบุชื่อไม่เกิน 100 ตัวอักษร",
      phone: "กรุณาระบุเบอร์โทรที่ถูกต้องและไม่เกิน 32 ตัวอักษร",
      attending: "กรุณาเลือกว่าจะมาร่วมงานหรือไม่",
      guests: "กรุณาระบุจำนวนผู้ร่วมงานเป็นจำนวนเต็มตั้งแต่ 1 ถึง 10 คน",
      declining: "หากไม่มาร่วมงาน จำนวนผู้ร่วมงานต้องเป็น 0",
      vegetarian: "กรุณาระบุจำนวนผู้ที่ต้องการอาหารมังสวิรัติให้ถูกต้อง",
      vegetarianLimit: "จำนวนผู้ที่ต้องการอาหารมังสวิรัติต้องไม่เกินจำนวนผู้ร่วมงาน กรุณาตรวจสอบอีกครั้ง",
      children: "กรุณาระบุจำนวนเด็กให้ถูกต้อง",
      childrenLimit: "จำนวนเด็กต้องไม่เกินจำนวนผู้ร่วมงาน กรุณาตรวจสอบอีกครั้ง",
      message: "กรุณากรอกหมายเหตุเป็นข้อความไม่เกิน 2,000 ตัวอักษร",
    },
    errors: {
      RSVP_INVALID_JSON: "รูปแบบคำตอบไม่ถูกต้อง กรุณาตรวจสอบและส่งอีกครั้ง",
      RSVP_VALIDATION_ERROR: "กรุณาตรวจสอบว่าข้อมูลที่กรอกถูกต้อง",
      RSVP_PAYLOAD_TOO_LARGE: "คำตอบยาวเกินไป กรุณาย่อข้อความแล้วลองใหม่",
      RSVP_UNSUPPORTED_MEDIA_TYPE: "รูปแบบคำตอบไม่ถูกต้อง กรุณาโหลดหน้าใหม่แล้วลองอีกครั้ง",
      RSVP_RATE_LIMITED: "มีการส่งคำตอบถี่เกินไป กรุณารอสักครู่แล้วลองใหม่",
      RSVP_CONFIGURATION_ERROR: "ขณะนี้ยังส่งคำตอบไม่ได้ กรุณาลองใหม่ในภายหลัง",
      RSVP_SUBMISSION_FAILED: "ขณะนี้ยังส่งคำตอบไม่ได้ กรุณาลองใหม่ในภายหลัง",
      RSVP_SUBMISSION_UNCERTAIN: "เรายังยืนยันไม่ได้ว่าส่งคำตอบสำเร็จหรือไม่ กรุณาติดต่อเราก่อนเพื่อหลีกเลี่ยงการส่งซ้ำ",
    },
    network: "การเชื่อมต่อขัดข้องหรือหมดเวลารอ",
    unexpected: "ได้รับการตอบกลับที่ไม่เป็นไปตามที่คาดไว้",
    retry: "กรุณารออย่างน้อย {seconds} วินาที",
    previous: "คำตอบก่อนหน้าอาจส่งสำเร็จแล้ว กรุณาติดต่อเราเพื่อตรวจสอบก่อน",
    separator: " ",
  },
} satisfies Record<Locale, RSVPCopy>;

const uncertainCode = "RSVP_SUBMISSION_UNCERTAIN";
const uncertain = canonicalErrors[uncertainCode];

export function localizeRSVPError(error: string, copy: RSVPCopy): string {
  const field = validationKeys.find(key => RSVP_VALIDATION_MESSAGES[key] === error);
  if (field) return copy.validation[field];

  const code = errorCodes.find(key => canonicalErrors[key] === error);
  if (code) return copy.errors[code];
  if (error === RSVP_NETWORK_ERROR.error) return [copy.network, copy.errors[uncertainCode]].join(copy.separator);

  // The response reader emits these composites from safe constants and a bounded Retry-After value.
  const protectionCodes = ["RSVP_PAYLOAD_TOO_LARGE", "RSVP_UNSUPPORTED_MEDIA_TYPE", "RSVP_RATE_LIMITED"] as const;
  for (const key of protectionCodes) {
    const prefix = canonicalErrors[key];
    if (!error.startsWith(prefix)) continue;
    const suffix = error.slice(prefix.length);
    if (suffix === uncertain) return [copy.errors[key], copy.errors[uncertainCode]].join(copy.separator);
    if (key !== "RSVP_RATE_LIMITED") break;

    const isUncertain = suffix.endsWith(uncertain);
    const retry = isUncertain ? suffix.slice(0, -uncertain.length) : suffix;
    const seconds = /^建議至少等 ([1-9][0-9]{0,4}) 秒。$/.exec(retry)?.[1];
    if (seconds && Number(seconds) <= 86_400) {
      const lines = [copy.errors[key], copy.retry.replace("{seconds}", seconds)];
      if (isUncertain) lines.push(copy.errors[uncertainCode]);
      return lines.join(copy.separator);
    }
  }

  return [copy.unexpected, copy.errors[uncertainCode]].join(copy.separator);
}
