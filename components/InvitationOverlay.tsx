import { useEffect, useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { weddingInfo } from "@/data/wedding";
import LanguageSwitcher from "./LanguageSwitcher";

type InvitationOverlayProps = {
  isOpened: boolean;
  isOpening: boolean;
  isRevealed: boolean;
  openInvitation: () => void;
  onRevealed: () => void;
};

export default function InvitationOverlay({
  isOpened,
  isOpening,
  isRevealed,
  openInvitation,
  onRevealed,
}: InvitationOverlayProps) {
  const dialog = useRef<HTMLDivElement>(null);
  const { locale, dictionary: { invitation } } = useLanguage();

  useEffect(() => {
    if (isOpened && !isRevealed) dialog.current?.focus({ preventScroll: true });
  }, [isOpened, isRevealed]);

  return (
    <div
      ref={dialog}
      lang={locale}
      tabIndex={isRevealed ? undefined : -1}
      role={isRevealed ? undefined : "dialog"}
      aria-modal={isRevealed ? undefined : true}
      aria-label={isRevealed ? undefined : invitation.title}
      className={isRevealed ? "contents" : "invitation-dialog fixed inset-0 z-[100] outline-none"}
      onKeyDown={(event) => {
        if (event.key !== "Tab" || isRevealed) return;
        event.preventDefault();
        const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)")]
          .filter((button) => !button.closest("[hidden]"));
        if (buttons.length === 0) return;
        const index = buttons.findIndex((button) => button === document.activeElement);
        const next = event.shiftKey ? (index <= 0 ? buttons.length - 1 : index - 1) : (index + 1) % buttons.length;
        buttons[next].focus();
      }}
    >
    <div
      inert={isRevealed}
      onTransitionEnd={(event) => {
        if (isOpened && event.target === event.currentTarget && event.propertyName === "opacity") {
          onRevealed();
        }
      }}
      className={`invitation-overlay fixed inset-0 overflow-hidden bg-[#faf7f2] text-stone-800 outline-none transition-opacity duration-1000 motion-reduce:transition-none ${
        isOpened ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {!isOpened && (
        <>
          <div className="absolute left-[-80px] top-[-80px] h-72 w-72 rounded-full bg-rose-200/50 blur-3xl" />
          <div className="absolute bottom-[-80px] right-[-80px] h-80 w-80 rounded-full bg-amber-200/50 blur-3xl" />

          <div className="invitation-layout flex min-h-screen items-center justify-center px-6">
            <div
              className={`relative h-[520px] w-[390px] max-w-[92vw] transition-all duration-700 motion-reduce:transition-none ${
                isOpening
                  ? "scale-105 opacity-0 blur-sm delay-[1000ms]"
                  : "scale-100 opacity-100"
              }`}
            >
              <div
                className={`absolute left-1/2 z-30 w-[82%] -translate-x-1/2 rounded-[1.7rem] border border-white/80 bg-[#fffdf9] px-6 py-7 text-center shadow-2xl shadow-stone-200/70 ${
                  isOpening ? "top-0 transition-all duration-1000 ease-out motion-reduce:transition-none" : "top-[150px]"
                }`}
              >
                <p className="mb-3 text-[11px] tracking-[0.35em] text-rose-300">
                  WEDDING INVITATION
                </p>

                <h1 className="font-serif text-3xl leading-tight text-stone-800 max-[350px]:-mx-5 max-[350px]:text-2xl max-[350px]:leading-[37.5px]">
                  {weddingInfo.couple.groom}
                  <span className="mx-2 text-rose-300">&</span>
                  {weddingInfo.couple.bride}
                </h1>

                <div className="mx-auto my-5 flex items-center justify-center gap-3 text-rose-300">
                  <span className="h-px w-12 bg-rose-200" />
                  <span className="text-xl">♡</span>
                  <span className="h-px w-12 bg-rose-200" />
                </div>

                <p data-localized className="mt-6 h-14 text-sm leading-7 text-stone-500">
                  {invitation.greeting}
                  <br />
                  {invitation.message}
                </p>
              </div>

              <div className="absolute bottom-20 left-0 z-10 h-64 w-full rounded-[2rem] bg-gradient-to-br from-[#ffe9e3] to-[#f8cfc8] shadow-2xl shadow-stone-200/70" />

              <div className="absolute bottom-[260px] left-1/2 z-20 h-24 w-[92%] -translate-x-1/2 rounded-t-[2rem] bg-gradient-to-b from-[#eeb4aa] to-[#f8cfc8]" />

              <div className="absolute bottom-20 left-0 z-40 h-64 w-full overflow-hidden rounded-[2rem]">
                <div className="absolute bottom-0 left-0 h-0 w-0 border-b-[256px] border-r-[195px] border-b-[#fde1da] border-r-transparent" />
                <div className="absolute bottom-0 right-0 h-0 w-0 border-b-[256px] border-l-[195px] border-b-[#fbd6ce] border-l-transparent" />
              </div>

              <div className="absolute bottom-20 left-0 z-50 h-64 w-full rounded-[2rem] bg-gradient-to-br from-[#fff0eb] to-[#f9d4cc] shadow-xl [clip-path:polygon(0_28%,50%_63%,100%_28%,100%_100%,0_100%)]" />

              <div className="absolute bottom-[146px] left-1/2 z-[60] flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-amber-100 to-amber-300 text-xl shadow-lg shadow-amber-200/60">
                ♡
              </div>

              <button
                data-localized
                onClick={openInvitation}
                disabled={isOpening}
                className={`absolute bottom-0 left-1/2 z-[70] grid h-11 w-[180px] -translate-x-1/2 place-items-center rounded-full bg-stone-800 px-8 text-sm leading-5 font-medium whitespace-nowrap text-white shadow-xl transition motion-safe:hover:scale-105 hover:bg-stone-700 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-stone-700 disabled:cursor-not-allowed ${
                  isOpening ? "opacity-0" : "opacity-100"
                }`}
              >
                {invitation.open} ♡
              </button>
            </div>
          </div>
        </>
      )}
    </div>
    <LanguageSwitcher invitation={!isRevealed} disabled={!isRevealed && (isOpening || isOpened)} />
    </div>
  );
}
