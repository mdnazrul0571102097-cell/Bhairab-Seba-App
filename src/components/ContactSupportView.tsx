import {ArrowLeft, CheckCircle2, MessageCircle} from 'lucide-react';
import {CONTACT_SUPPORT} from '../data/bhairabContacts';

interface ContactSupportViewProps {
  onBack: () => void;
}

export function ContactSupportView({onBack}: ContactSupportViewProps) {
  return (
    <div className="min-h-dvh bg-[#EEF1F6]">
      {/* Compact Brighter Bhairab Bridges Header matching Home Screen */}
      <header className="sticky top-0 z-30 overflow-hidden rounded-b-[22px] bg-[#1C3154] text-white shadow-[0_8px_22px_-6px_rgba(15,23,42,0.28)]">
        <img
          src="/header-bridges.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70 brightness-110"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#172B4B]/60 via-[#1F3861]/42 to-[#142644]/72"
        />

        <div className="relative z-10 mx-auto flex max-w-5xl items-center gap-3 px-3.5 py-2.5 sm:px-6 sm:py-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="হোম স্ক্রিনে ফিরে যান"
            className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-xl bg-white/14 text-white backdrop-blur-[2px] transition-colors hover:bg-white/22 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBC475]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <div className="min-w-0 flex-1">
            <h1 className="truncate text-[19.5px] sm:text-[22px] font-bold leading-[1.3] text-[#EBC475] drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]">
              {CONTACT_SUPPORT.pageTitle}
            </h1>
            <p className="truncate text-[12.5px] sm:text-[13.5px] font-medium leading-[1.35] text-white/90">
              {CONTACT_SUPPORT.pageSubtitle} • ভৈরব সেবা
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-3.5 py-4 pb-[110px] sm:px-6 sm:py-6 sm:pb-[120px]">
        <section className="rounded-[18px] border border-white bg-white p-5 sm:p-6 ring-1 ring-slate-900/[0.045] shadow-[0_10px_22px_-4px_rgba(15,23,42,0.12),0_4px_9px_-2px_rgba(15,23,42,0.06)]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] text-white shadow-[0_6px_14px_-2px_rgba(30,58,138,0.4)]">
              <MessageCircle className="h-5.5 w-5.5" aria-hidden="true" />
            </div>
            <h2 className="text-[18.5px] sm:text-[20px] font-bold leading-[1.35] text-[#111827]">
              {CONTACT_SUPPORT.questionTitle}
            </h2>
          </div>

          <ul className="mt-4 space-y-2.5">
            {CONTACT_SUPPORT.reasons.map((reason) => (
              <li
                key={reason}
                className="flex items-start gap-2.5 rounded-[12px] bg-[#F4F6FA] px-3.5 py-2.5 text-[14.5px] sm:text-[15.5px] font-medium leading-[1.55] text-[#1E293B]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1D4ED8]"
                  aria-hidden="true"
                />
                <span>{reason}</span>
              </li>
            ))}
          </ul>

          <a
            href={CONTACT_SUPPORT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[48px] w-full sm:w-auto sm:min-w-[260px] items-center justify-center gap-2.5 rounded-[14px] bg-gradient-to-r from-[#16A34A] to-[#15803D] px-5 py-3 text-[15.5px] font-bold text-white shadow-[0_6px_16px_-3px_rgba(22,163,74,0.45)] transition-all hover:brightness-105 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
          >
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{CONTACT_SUPPORT.whatsappButtonLabel}</span>
          </a>
        </section>
      </main>
    </div>
  );
}
