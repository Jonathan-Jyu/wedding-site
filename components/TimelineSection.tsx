"use client";

import { motion } from "framer-motion";
import { weddingInfo, weddingTimeline } from "@/data/wedding";
import { useLanguage } from "@/contexts/LanguageContext";
import { formatCopy } from "@/data/i18n";

export default function TimelineSection() {
  const { locale, dictionary: { timeline } } = useLanguage();
  return (
    <section id="timeline" data-localized className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs tracking-[0.4em] text-rose-300">
              {timeline.eyebrow}
            </p>

            <h2 className="font-serif text-4xl text-stone-800 md:text-5xl">
              {timeline.title}
            </h2>

            <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-rose-200 to-transparent" />

            <p className="mx-auto mt-5 max-w-md leading-7 text-stone-500">
              {timeline.intro}
              <br className="hidden md:block" />
              {locale !== "zh-TW" && " "}{timeline.introEnd}
            </p>
          </div>

          <div className="mx-auto max-w-3xl rounded-[2rem] border border-white/70 bg-white/70 p-6 shadow-xl shadow-stone-200/50 backdrop-blur md:p-8">
            <div className="relative space-y-8">
              <div className="absolute left-6 top-8 hidden h-[calc(100%-4rem)] w-px bg-gradient-to-b from-rose-200 via-amber-200 to-rose-100 md:block" />
              {weddingTimeline.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 80 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{
                    duration: 1.6,
                    delay: index * 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative grid gap-5 rounded-3xl bg-[#fffaf7] p-6 md:grid-cols-[120px_1fr] md:p-7"
                >
                
                  <div className="flex items-center gap-4 md:block">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full text-2xl font-bold shadow-sm md:mb-4 ${
                        item.color === "rose"
                          ? "bg-rose-100 text-rose-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {item.icon}
                    </div>

                    <p
                      className={`font-serif text-3xl md:text-4xl ${
                        item.color === "rose"
                          ? "text-rose-700"
                          : "text-amber-700"
                      }`}
                    >
                      {item.time}
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 text-xl font-semibold text-stone-800">
                      {timeline[item.id].title}
                    </p>

                    <p className="leading-7 text-stone-500">
                      {formatCopy(timeline[item.id].description, { floor: weddingInfo.venue.floor, hall: weddingInfo.venue.banquetHall })}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
    </section>
  );
}
