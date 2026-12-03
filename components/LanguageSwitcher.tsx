"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { languageLabels, locales } from "@/data/i18n";

export default function LanguageSwitcher({ invitation, disabled }: { invitation: boolean; disabled: boolean }) {
  const { locale, dictionary, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const expanded = open && !disabled;

  useEffect(() => {
    if (!expanded) return;
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [expanded]);

  return (
    <div
      ref={root}
      data-language-switcher={invitation ? "invitation" : "page"}
      data-localized
      className="fixed z-[60] text-stone-700"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !expanded) return;
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        trigger.current?.focus({ preventScroll: true });
      }}
    >
      <button
        ref={trigger}
        type="button"
        disabled={disabled}
        aria-expanded={expanded}
        aria-controls={listId}
        aria-label={`${dictionary.language}: ${languageLabels[locale].name}`}
        className="flex min-h-9 items-center gap-1.5 rounded-full border border-white/70 bg-white/80 px-3 text-xs font-medium shadow-lg backdrop-blur-md hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-700"
        onClick={() => setOpen(!expanded)}
      >
        <Globe size={14} aria-hidden="true" />
        <span lang={locale}>{languageLabels[locale].short}</span>
        <ChevronDown size={12} aria-hidden="true" />
      </button>
      <ul id={listId} hidden={!expanded} aria-label={dictionary.language}
        className="absolute right-0 top-full mt-2 max-h-[calc(100svh-7rem)] w-max min-w-32 max-w-[calc(100vw-2rem)] overflow-auto rounded-2xl border border-white/80 bg-[#fffdf9] p-1 shadow-lg">
        {locales.map((option) => (
          <li key={option}>
            <button
              type="button"
              lang={option}
              aria-pressed={locale === option}
              className="flex min-h-9 w-full items-center justify-between gap-3 rounded-xl px-3 py-1 text-start text-sm leading-relaxed aria-pressed:bg-rose-50 hover:bg-stone-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-stone-700"
              onClick={() => {
                setLocale(option);
                setOpen(false);
                trigger.current?.focus({ preventScroll: true });
              }}
            >
              {languageLabels[option].name}
              {locale === option && <Check size={14} aria-hidden="true" />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
