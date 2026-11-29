import {
  ArrowLeft,
  Award,
  Building2,
  Compass,
  Info,
  Landmark,
  MapPin,
  MessageCircle,
  Navigation,
  ShieldCheck,
  Waves,
} from 'lucide-react';
import {ABOUT_BHAIRAB} from '../data/bhairabContacts';

interface AboutBhairabViewProps {
  logoSrc: string;
  onBack: () => void;
}

interface FactTheme {
  card: string;
  iconBox: string;
  label: string;
}

const FACT_THEMES: FactTheme[] = [
  // ০. জেলা ও বিভাগ — নীল
  {
    card: 'border-[#BFDBFE] border-l-[#2563EB] bg-[#EFF6FF]/85',
    iconBox: 'bg-[#DBEAFE] text-[#1D4ED8]',
    label: 'text-[#1E3A8A]',
  },
  // ১. প্রশাসনিক কাঠামো — সবুজ
  {
    card: 'border-[#BBF7D0] border-l-[#16A34A] bg-[#F0FDF4]/85',
    iconBox: 'bg-[#DCFCE7] text-[#15803D]',
    label: 'text-[#14532D]',
  },
  // ২. প্রধান নদী — ফিরোজা
  {
    card: 'border-[#A5F3FC] border-l-[#0891B2] bg-[#ECFEFF]/85',
    iconBox: 'bg-[#CFFAFE] text-[#0E7490]',
    label: 'text-[#164E63]',
  },
  // ৩. ভৌগোলিক ও যোগাযোগ গুরুত্ব — কমলা
  {
    card: 'border-[#FED7AA] border-l-[#EA580C] bg-[#FFF7ED]/85',
    iconBox: 'bg-[#FFEDD5] text-[#C2410C]',
    label: 'text-[#7C2D12]',
  },
  // ৪. ভৈরব কেন বিখ্যাত — বেগুনি
  {
    card: 'border-[#DDD6FE] border-l-[#7C3AED] bg-[#F5F3FF]/85',
    iconBox: 'bg-[#EDE9FE] text-[#6D28D9]',
    label: 'text-[#4C1D95]',
  },
];

const LANDMARK_TAG_STYLES = [
  'border-[#93C5FD] bg-[#EFF6FF] text-[#1E3A8A]',
  'border-[#99F6E4] bg-[#F0FDFA] text-[#134E4A]',
  'border-[#C4B5FD] bg-[#F5F3FF] text-[#4C1D95]',
  'border-[#86EFAC] bg-[#F0FDF4] text-[#14532D]',
];

export function AboutBhairabView({logoSrc, onBack}: AboutBhairabViewProps) {
  const renderFactIcon = (index: number) => {
    const iconClass = 'h-4.5 w-4.5 shrink-0';
    switch (index) {
      case 0:
        return <MapPin className={iconClass} aria-hidden="true" />;
      case 1:
        return <Building2 className={iconClass} aria-hidden="true" />;
      case 2:
        return <Waves className={iconClass} aria-hidden="true" />;
      case 3:
        return <Navigation className={iconClass} aria-hidden="true" />;
      default:
        return <Award className={iconClass} aria-hidden="true" />;
    }
  };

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
            <h1 className="truncate text-[20px] sm:text-[22px] font-bold leading-[1.35] text-[#C9A86A]">
              {ABOUT_BHAIRAB.pageHeaderTitle}
            </h1>
            <p className="truncate text-[13.5px] font-medium leading-[1.45] text-[#C9A86A]">
              ভৈরব উপজেলা, কিশোরগঞ্জ
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-4 px-4 py-5 pb-12 sm:px-6 sm:py-6">
        {/* ১. Intro Header Card: ভৈরব পরিচিতি */}
        <section className="rounded-[18px] border border-[#93C5FD]/80 border-l-[5px] border-l-[#0284C7] bg-gradient-to-br from-[#EFF6FF] via-[#F0F9FF] to-[#ECFEFF] p-5 sm:p-6 shadow-[0_5px_16px_rgba(2,132,199,0.09)]">
          <div className="flex items-center gap-4">
            <div className="flex h-19 w-19 sm:h-21 sm:w-21 shrink-0 items-center justify-center rounded-2xl bg-white/90 p-1.5 shadow-[0_3px_10px_rgba(27,42,65,0.1)] ring-1 ring-[#0284C7]/20">
              <img
                src={logoSrc}
                alt="ভৈরব সেবা প্রতীক"
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-xl object-contain"
              />
            </div>
            <div className="min-w-0">
              <h2 className="text-[20px] sm:text-[22px] font-bold leading-[1.35] text-[#0F294A]">
                {ABOUT_BHAIRAB.title}
              </h2>
              <p className="mt-1.5 text-[15px] sm:text-[16px] font-medium leading-[1.65] text-[#1E3A5F]">
                {ABOUT_BHAIRAB.subtitle}
              </p>
            </div>
          </div>
        </section>

        {/* ২. Key Facts Section: মূল তথ্যসমূহ */}
        <section className="rounded-[18px] border border-[#E8E4DC] bg-white p-4.5 sm:p-6 shadow-[0_4px_14px_rgba(27,42,65,0.045)]">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#1B2A41]/10 text-[#1B2A41]"
              aria-hidden="true"
            >
              <Compass className="h-4.5 w-4.5" />
            </span>
            <h3 className="text-[18.5px] font-bold leading-[1.4] text-[#1B2A41]">
              {ABOUT_BHAIRAB.keyFactsTitle}
            </h3>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:gap-3.5">
            {ABOUT_BHAIRAB.highlights.map((item, idx) => {
              const theme = FACT_THEMES[idx % FACT_THEMES.length];
              return (
                <div
                  key={item.label}
                  className={`rounded-[14px] border border-l-[4px] p-3.5 sm:p-4 transition-colors ${theme.card}`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${theme.iconBox}`}
                      aria-hidden="true"
                    >
                      {renderFactIcon(idx)}
                    </span>
                    <span
                      className={`text-[15px] font-bold leading-[1.4] ${theme.label}`}
                    >
                      {item.label}
                    </span>
                  </div>
                  <p className="mt-2 text-[15.5px] sm:text-[16px] font-normal leading-[1.7] text-[#1E293B]">
                    {item.value}
                  </p>
                </div>
              );
            })}

            {/* পরিচিত স্থাপনা — রঙিন হাইলাইট ট্যাগ আকারে */}
            <div className="rounded-[14px] border border-[#C7D2FE] border-l-[4px] border-l-[#4F46E5] bg-[#EEF2FF]/75 p-3.5 sm:p-4">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E0E7FF] text-[#4338CA]"
                  aria-hidden="true"
                >
                  <Landmark className="h-4.5 w-4.5 shrink-0" />
                </span>
                <span className="text-[15px] font-bold leading-[1.4] text-[#312E81]">
                  {ABOUT_BHAIRAB.landmarksTitle}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {ABOUT_BHAIRAB.landmarks.map((landmark, idx) => {
                  const tagStyle =
                    LANDMARK_TAG_STYLES[idx % LANDMARK_TAG_STYLES.length];
                  return (
                    <span
                      key={landmark}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[14px] sm:text-[14.5px] font-semibold leading-[1.45] shadow-[0_1px_3px_rgba(27,42,65,0.05)] ${tagStyle}`}
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
                      <span>{landmark}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ৩. About App Section: অ্যাপ সম্পর্কে — হালকা ফিরোজা/নীল-সবুজ হাইলাইট কার্ড */}
        <section className="rounded-[18px] border border-[#99F6E4] border-l-[5px] border-l-[#0F766E] bg-gradient-to-br from-[#F0FDFA] to-[#ECFEFF] p-5 sm:p-6 shadow-[0_4px_14px_rgba(15,118,110,0.08)]">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl bg-[#CCFBF1] text-[#0F766E]"
              aria-hidden="true"
            >
              <ShieldCheck className="h-5 w-5" />
            </span>
            <h3 className="text-[18.5px] font-bold leading-[1.4] text-[#134E4A]">
              {ABOUT_BHAIRAB.appNoteTitle}
            </h3>
          </div>
          <p className="mt-3 text-[15.5px] sm:text-[16px] font-normal leading-[1.75] text-[#1E293B]">
            {ABOUT_BHAIRAB.appNoteBody}
          </p>
        </section>

        {/* ৪. Contact & Update Note: হালকা কমলা/সফট অ্যাম্বার বক্স + WhatsApp Button */}
        <section className="rounded-[18px] border border-[#FCD34D]/80 border-l-[5px] border-l-[#D97706] bg-gradient-to-br from-[#FFFBEB] to-[#FFF7ED] p-5 sm:p-6 shadow-[0_4px_14px_rgba(217,119,6,0.08)]">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B45309]"
              aria-hidden="true"
            >
              <Info className="h-5 w-5" />
            </span>
            <h3 className="text-[18.5px] font-bold leading-[1.4] text-[#78350F]">
              {ABOUT_BHAIRAB.supportTitle}
            </h3>
          </div>
          <p className="mt-2.5 text-[15.5px] sm:text-[16px] font-normal leading-[1.75] text-[#1E293B]">
            {ABOUT_BHAIRAB.supportNote}
          </p>

          <a
            href={ABOUT_BHAIRAB.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-[50px] w-full sm:w-auto sm:min-w-[240px] items-center justify-center gap-2.5 rounded-[14px] bg-[#16A34A] px-5 py-3 text-[16px] font-bold text-white shadow-xs transition-all hover:bg-[#15803D] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
          >
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{ABOUT_BHAIRAB.whatsappButtonLabel}</span>
          </a>
        </section>
      </main>
    </div>
  );
}
