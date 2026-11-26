import {ArrowLeft, Building2, Compass, MapPin, ShieldCheck} from 'lucide-react';
import {ABOUT_BHAIRAB} from '../data/bhairabContacts';

interface AboutBhairabViewProps {
  logoSrc: string;
  onBack: () => void;
}

export function AboutBhairabView({logoSrc, onBack}: AboutBhairabViewProps) {
  return (
    <div className="min-h-dvh bg-[#F7F5F0]">
      {/* Compact Soft Matte Slate-Navy Header */}
      <header className="sticky top-0 z-30 rounded-b-[20px] bg-[#1B2A41] text-white shadow-[0_6px_18px_rgba(27,42,65,0.12)]">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onBack}
            aria-label="হোম স্ক্রিনে ফিরে যান"
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-white/20 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A86A]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            <h1 className="truncate text-[21px] font-bold leading-[1.35] text-[#C9A86A]">
              {ABOUT_BHAIRAB.title}
            </h1>
            <p className="truncate text-[13.5px] font-medium leading-[1.45] text-[#C9A86A]/90">
              ভৈরব উপজেলা, কিশোরগঞ্জ
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-4 px-4 py-5 pb-12 sm:px-6 sm:py-7">
        <section className="rounded-[16px] border border-[#E8E4DC] bg-white p-5 sm:p-6 shadow-[0_4px_14px_rgba(27,42,65,0.04)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <img
              src={logoSrc}
              alt="ভৈরব সেবা প্রতীক"
              referrerPolicy="no-referrer"
              className="h-18 w-18 shrink-0 rounded-full border-2 border-[#C9A86A]/45 object-cover shadow-xs"
            />
            <div>
              <h2 className="text-[20.5px] font-bold leading-[1.4] text-[#1E293B]">
                ভৈরব উপজেলা, কিশোরগঞ্জ
              </h2>
              <p className="mt-1 text-[15px] font-medium leading-[1.55] text-[#64748B]">
                {ABOUT_BHAIRAB.subtitle}
              </p>
            </div>
          </div>

          <p className="mt-4 text-[15.5px] sm:text-[16.5px] font-normal leading-[1.7] text-[#475569]">
            {ABOUT_BHAIRAB.intro}
          </p>
        </section>

        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ABOUT_BHAIRAB.highlights.map((item, idx) => (
            <div
              key={item.label}
              className="rounded-[16px] border border-[#E8E4DC] bg-white p-4 sm:p-5 shadow-[0_4px_14px_rgba(27,42,65,0.03)]"
            >
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#64748B]">
                {idx === 0 && (
                  <MapPin className="h-4 w-4 text-[#1B2A41]" aria-hidden="true" />
                )}
                {idx === 1 && (
                  <Building2
                    className="h-4 w-4 text-[#1B2A41]"
                    aria-hidden="true"
                  />
                )}
                {idx === 2 && (
                  <Compass
                    className="h-4 w-4 text-[#1B2A41]"
                    aria-hidden="true"
                  />
                )}
                {idx === 3 && (
                  <ShieldCheck
                    className="h-4 w-4 text-[#1B2A41]"
                    aria-hidden="true"
                  />
                )}
                <span>{item.label}</span>
              </div>
              <p className="mt-1.5 text-[15.5px] sm:text-[16.5px] font-semibold leading-[1.5] text-[#1E293B]">
                {item.value}
              </p>
            </div>
          ))}
        </section>

        <section className="rounded-[16px] border border-[#E8E4DC] bg-white p-5 sm:p-6 shadow-[0_4px_14px_rgba(27,42,65,0.03)]">
          <h3 className="text-[16.5px] font-bold leading-[1.45] text-[#1E293B]">
            {ABOUT_BHAIRAB.unionsTitle}
          </h3>
          <p className="mt-2 text-[15.5px] font-normal leading-[1.7] text-[#475569]">
            ভৈরব পৌরসভা ছাড়াও উপজেলার ৭টি ইউনিয়ন হলো:{' '}
            <span className="font-semibold text-[#1E293B]">
              {ABOUT_BHAIRAB.unions.join(' • ')}
            </span>
            ।
          </p>
        </section>

        <section className="rounded-[16px] border border-[#E8E4DC] bg-white p-5 sm:p-6 shadow-[0_4px_14px_rgba(27,42,65,0.03)]">
          <h3 className="text-[16.5px] font-bold leading-[1.45] text-[#1E293B]">
            {ABOUT_BHAIRAB.appNoteTitle}
          </h3>
          <p className="mt-2 text-[15.5px] sm:text-[16.5px] font-normal leading-[1.7] text-[#475569]">
            {ABOUT_BHAIRAB.appNoteBody}
          </p>
        </section>
      </main>
    </div>
  );
}
