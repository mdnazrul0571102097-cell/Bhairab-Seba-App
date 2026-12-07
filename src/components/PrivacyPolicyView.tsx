import {ArrowLeft, ExternalLink, Lock, MapPin, MessageSquare, ShieldCheck} from 'lucide-react';
import {CONTACT_SUPPORT} from '../data/bhairabContacts';

interface PrivacyPolicyViewProps {
  onBack: () => void;
}

export function PrivacyPolicyView({onBack}: PrivacyPolicyViewProps) {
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
              প্রাইভেসি পলিসি
            </h1>
            <p className="truncate text-[12.5px] sm:text-[13.5px] font-medium leading-[1.35] text-white/90">
              গোপনীয়তা ও তথ্য নিরাপত্তা নীতি • ভৈরব সেবা
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-3.5 px-3.5 py-4 pb-[110px] sm:px-6 sm:py-6 sm:pb-[120px]">
        <section className="rounded-[18px] border border-[#99F6E4] border-l-[5px] border-l-[#0F766E] bg-gradient-to-br from-[#F0FDFA] to-[#ECFEFF] p-4.5 sm:p-5 shadow-[0_6px_18px_-4px_rgba(15,118,110,0.12)]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#CCFBF1] text-[#0F766E]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="text-[17px] sm:text-[18.5px] font-bold text-[#134E4A]">
              ১০০% অফলাইন ও ব্যক্তিগত তথ্য সুরক্ষিত
            </h2>
          </div>
          <p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.7] text-[#1E293B]">
            ভৈরব সেবা অ্যাপে কোনো লগইন, অ্যাকাউন্ট, বিজ্ঞাপন বা ট্র্যাকিং নেই। আপনার কোনো
            ব্যক্তিগত তথ্য আমাদের কোনো সার্ভারে পাঠানো বা সংরক্ষণ করা হয় না।
          </p>
        </section>

        <section className="rounded-[18px] border border-white bg-white p-4.5 sm:p-5 ring-1 ring-slate-900/[0.045] shadow-[0_10px_22px_-4px_rgba(15,23,42,0.11)]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1D4ED8]">
              <Lock className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <h3 className="text-[16px] sm:text-[17px] font-bold text-[#111827]">
              ফোনে সংরক্ষিত জরুরি SOS নম্বর
            </h3>
          </div>
          <p className="mt-2 text-[14px] sm:text-[15px] leading-[1.68] text-[#475569]">
            SOS ফিচারে আপনি যে ৩টি পারিবারিক/জরুরি নম্বর সেভ করেন, সেগুলো কেবল আপনার নিজের ফোনের
            ভেতরেই (Local Storage / SharedPreferences) জমা থাকে। আপনি যেকোনো সময় নম্বরগুলো এডিট বা
            ডিলিট করতে পারবেন।
          </p>
        </section>

        <section className="rounded-[18px] border border-white bg-white p-4.5 sm:p-5 ring-1 ring-slate-900/[0.045] shadow-[0_10px_22px_-4px_rgba(15,23,42,0.11)] space-y-3">
          <h3 className="text-[16px] sm:text-[17px] font-bold text-[#111827]">
            ব্যবহৃত পারমিশন ও তার কারণ
          </h3>

          <div className="flex items-start gap-2.5 rounded-[12px] bg-[#F8FAFC] p-3">
            <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
            <div className="text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#334155]">
              <strong>লোকেশন (Location):</strong> কেবল আপনি SOS বাটন ২ সেকেন্ড চেপে ধরলে
              তাৎক্ষণিক Google Maps লিংকসহ SMS পাঠানোর জন্য ফোরগ্রাউন্ড লোকেশন ব্যবহার হয়। ব্যাকগ্রাউন্ডে
              কখনোই লোকেশন ট্র্যাক করা হয় না।
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-[12px] bg-[#F8FAFC] p-3">
            <MessageSquare className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#DC2626]" aria-hidden="true" />
            <div className="text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#334155]">
              <strong>SMS (SEND_SMS):</strong> কেবল আপনি বিপদে পড়ে SOS বাটন ২ সেকেন্ড চেপে
              ধরলে আপনার সিম কার্ডের মাধ্যমে সেভ করা ৩টি নম্বরে জরুরি মেসেজ পাঠাতে ব্যবহৃত হয়।
            </div>
          </div>
        </section>

        <section className="rounded-[18px] border border-[#FDE68A] bg-[#FFFBEB] p-4.5 sm:p-5 shadow-[0_6px_18px_-4px_rgba(217,119,6,0.1)]">
          <h3 className="text-[16px] sm:text-[17px] font-bold text-[#78350F]">
            অস্বীকৃতি ও সরকারি তথ্যের উৎস (Disclaimer)
          </h3>
          <p className="mt-1.5 text-[13.5px] sm:text-[14.5px] leading-[1.68] text-[#78350F]">
            ভৈরব সেবা কোনো সরকারি অ্যাপ নয় এবং কোনো সরকারি প্রতিষ্ঠানের
            প্রতিনিধিত্ব করে না। জরুরি সেবা ও হটলাইন নম্বরগুলো{' '}
            <a
              href="https://bhairab.kishoreganj.gov.bd"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              bhairab.kishoreganj.gov.bd
            </a>
            ,{' '}
            <a
              href="https://bangladesh.gov.bd"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              bangladesh.gov.bd
            </a>
            ,{' '}
            <a
              href="https://www.police.gov.bd"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              police.gov.bd
            </a>
            ,{' '}
            <a
              href="https://fireservice.gov.bd"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              fireservice.gov.bd
            </a>{' '}
            এবং{' '}
            <a
              href="https://railway.gov.bd"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              railway.gov.bd
            </a>{' '}
            থেকে সংগৃহীত।
          </p>
        </section>

        <section className="rounded-[18px] border border-white bg-white p-4.5 sm:p-5 ring-1 ring-slate-900/[0.045] shadow-[0_10px_22px_-4px_rgba(15,23,42,0.11)]">
          <h3 className="text-[16px] sm:text-[17px] font-bold text-[#111827]">
            যোগাযোগ ও পূর্ণাঙ্গ ওয়েব নীতিমালা
          </h3>
          <p className="mt-1.5 text-[14px] leading-[1.65] text-[#475569]">
            প্রাইভেসি বা তথ্য সংশোধন সংক্রান্ত যেকোনো প্রশ্নে আমাদের অফিসিয়াল হোয়াটসঅ্যাপে যোগাযোগ
            করতে পারেন।
          </p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            <a
              href={CONTACT_SUPPORT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[42px] items-center gap-2 rounded-[12px] bg-[#16A34A] px-4 text-[13.5px] font-bold text-white shadow-sm transition-all hover:brightness-105"
            >
              <span>হোয়াটসঅ্যাপ সাপোর্ট</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>  <section className="rounded-[18px] border border-white bg-white p-4.5 sm:p-5 ring-1 ring-slate-900/[0.045] shadow-sm">
        <h3 className="text-[16px] sm:text-[17px] font-bold text-[#111827]">
          তথ্যের উৎস ও দাবিত্যাগ
        </h3>
        <p className="mt-2 text-[14px] sm:text-[15px] leading-[1.68] text-[#475569]">
          ভৈরব সেবা কোনো সরকারি অ্যাপ নয়। এটি সরকারের সাথে অফিশিয়ালভাবে যুক্ত নয়। সকল নাম্বার পাবলিক সোর্স থেকে সংগ্রহ করা।
        </p>
        <div className="mt-3 space-y-2 text-[14px] leading-[1.6] text-[#334155]">
          <p><strong>তথ্যের উৎস:</strong></p>
          <p><a className="text-blue-600 underline" href="https://bhairab.kishoreganj.gov.bd" target="_blank" rel="noopener noreferrer">ভৈরব উপজেলা - bhairab.kishoreganj.gov.bd</a></p>
          <p><a className="text-blue-600 underline" href="https://police.gov.bd" target="_blank" rel="noopener noreferrer">বাংলাদেশ পুলিশ - police.gov.bd</a></p>
          <p><a className="text-blue-600 underline" href="https://fireservice.gov.bd" target="_blank" rel="noopener noreferrer">ফায়ার সার্ভিস - fireservice.gov.bd</a></p>
          <p><a className="text-blue-600 underline" href="https://railway.gov.bd" target="_blank" rel="noopener noreferrer">বাংলাদেশ রেলওয়ে - railway.gov.bd</a></p>
          <p><a className="text-blue-600 underline" href="https://dghs.gov.bd" target="_blank" rel="noopener noreferrer">স্বাস্থ্য অধিদপ্তর - dghs.gov.bd</a></p>
        </div>
      </section>
      </main>
    </div>
  );
}
