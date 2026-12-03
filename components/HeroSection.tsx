import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { weddingInfo } from "@/data/wedding";
import HeroCountdown from "./HeroCountdown";

export default function HeroSection({ headingRef }: { headingRef: React.Ref<HTMLHeadingElement> }) {
  const { locale, dictionary: { hero } } = useLanguage();
  return (
    <section id="home" lang={locale} className="relative flex items-center justify-center overflow-hidden px-6 pb-16 pt-28 md:pt-32">
        <div className="absolute left-[-120px] top-[-120px] h-80 w-80 rounded-full bg-rose-200/40 blur-3xl" />
        <div className="absolute bottom-[-120px] right-[-120px] h-96 w-96 rounded-full bg-amber-200/40 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
            <p className="mb-5 text-sm tracking-[0.35em] text-stone-500">
            OUR WEDDING
            </p>

            <h1 ref={headingRef} tabIndex={-1} className="mb-6 flex flex-wrap items-center justify-center gap-2 font-serif text-4xl leading-tight text-stone-800 outline-none sm:text-5xl md:text-7xl">
            <span>{weddingInfo.couple.groom}</span>

            <Image
                src="/kitty蝴蝶結_2.png"
                alt="kitty bow"
                width={80}
                height={80}
                className="translate-y-[-4px] object-contain w-12 md:w-16"
            />

            <span>{weddingInfo.couple.bride}</span>
            </h1>
            <p className="mb-8 font-serif text-lg tracking-[0.25em] text-[#b89b8a] md:text-3xl">
            {weddingInfo.couple.groomChineseName} & {weddingInfo.couple.brideChineseName}
            </p>

            <p className="mb-10 text-xl text-stone-600 md:text-2xl">
            {weddingInfo.date}
            </p>

            <HeroCountdown />

            <div className="mx-auto max-w-2xl rounded-[2rem] border border-white/70 bg-white/75 p-8 shadow-xl shadow-stone-200/50 backdrop-blur">
            <p data-localized className="mb-3 text-lg font-medium text-stone-700">
                {hero.ceremony}
            </p>
            <p data-localized className="text-stone-500">
                {hero.venue(weddingInfo.venue)}
            </p>
            <div className="my-6 h-px bg-stone-200" />
            <p data-localized className="leading-8 text-stone-500">
                {hero.greeting}
                <br className="hidden md:block" />
                {locale !== "zh-TW" && " "}{hero.message}
            </p>
            </div>
        </div>
    </section>
  );
}
