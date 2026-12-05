"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import type { Story } from "@/data/story";
import { useLanguage } from "@/contexts/LanguageContext";
import { formatCopy } from "@/data/i18n";

type StorySectionProps = {
  stories: Story[];
};

function StoryPhoto({ image, title, year, unavailable }: { image: NonNullable<Story["image"]>; title: string; year: string; unavailable: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-[1.5rem]" onLoadCapture={() => setFailed(false)}>
      <div style={{ aspectRatio: image.width / image.height }} />
      <Image
        src={image.src}
        alt={title}
        aria-hidden={failed || undefined}
        fill
        sizes="(orientation: landscape) and (max-height: 500px) min(28vw, 180px, 35svh), (min-width: 768px) 220px, calc(100vw - 88px)"
        loading="lazy"
        className="object-cover transition duration-700 motion-safe:hover:scale-105"
        draggable={false}
        onError={() => setFailed(true)}
      />
      {failed && (
        <div
          role="img"
          aria-label={unavailable}
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-rose-100 via-[#fff7f4] to-amber-100"
        >
          <p className="font-serif text-4xl text-rose-200">{year}</p>
        </div>
      )}
    </div>
  );
}

export default function StorySection({ stories }: StorySectionProps) {
  const { dictionary: { story: copy } } = useLanguage();
  return (
    <section id="story" data-localized className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs tracking-[0.4em] text-rose-300">
            {copy.eyebrow}
          </p>
          <h2 className="font-serif text-4xl text-stone-800 md:text-5xl">
            {copy.title}
          </h2>
          <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
        </div>

        <div className="space-y-8">
          {stories.map((story, index) => {
            const { title, description } = copy.items[story.id];
            return (
              <motion.div
                key={story.id}
                initial={{ y: 60 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 1.2,
                  delay: index * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="story-card grid gap-6 rounded-[2rem] border border-white/70 bg-white/70 p-5 shadow-xl shadow-stone-200/50 backdrop-blur motion-reduce:transform-none! md:grid-cols-[220px_1fr] md:p-6"
              >
                {story.image ? (
                  <StoryPhoto key={story.image.src} image={story.image} title={title} year={story.year}
                    unavailable={formatCopy(copy.unavailable, { photo: title })} />
                ) : (
                  <div className="overflow-hidden rounded-[1.5rem]">
                    <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-rose-100 via-[#fff7f4] to-amber-100">
                      <p className="font-serif text-4xl text-rose-200">{story.year}</p>
                    </div>
                  </div>
                )}

                <div className="flex min-w-0 flex-col justify-center">
                  <p className="mb-2 font-serif text-3xl text-rose-700">
                    {story.year}
                  </p>
                  <h3 className="mb-3 text-xl font-semibold text-stone-800">
                    {title}
                  </h3>
                  <p className="leading-8 text-stone-500">
                    {description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
