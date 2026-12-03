import {
  AlertTriangle,
  ArrowLeft,
  Clock,
  Droplets,
  Info,
  MessageCircle,
  PhoneCall,
  Search,
  X,
} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  BLOOD_DONOR_INFO,
  matchesContactQuery,
  toBengaliCount,
  type ContactEntry,
  type ServiceCategory,
} from '../data/bhairabContacts';
import {ContactCard} from './ContactCard';
import {TransportView} from './TransportView';

interface CategoryViewProps {
  category: ServiceCategory;
  contacts: ContactEntry[];
  copiedId: string | null;
  onCopy: (phone: string, copyKey: string) => void;
  onBack: () => void;
  onOpenContact?: () => void;
}

type MunicipalitySubTab = 'pourashava' | 'upazila' | 'bhumi';

const MUNICIPALITY_SUB_TABS: {id: MunicipalitySubTab; label: string}[] = [
  {id: 'pourashava', label: 'পৌরসভা সেবা'},
  {id: 'upazila', label: 'উপজেলা সেবা'},
  {id: 'bhumi', label: 'ভূমি সেবা'},
];

export function CategoryView({
  category,
  contacts,
  copiedId,
  onCopy,
  onBack,
  onOpenContact,
}: CategoryViewProps) {
  const [localQuery, setLocalQuery] = useState('');
  const [municipalityTab, setMunicipalityTab] =
    useState<MunicipalitySubTab>('pourashava');

  const isMunicipalityCategory = category.id === 'municipality';
  const isTransportCategory = category.id === 'transport';
  const isBloodCategory = category.id === 'blood';

  const filteredContacts = useMemo(() => {
    const trimmed = localQuery.trim();
    return contacts.filter((c) => {
      if (isMunicipalityCategory && !trimmed && c.subGroup) {
        if (c.subGroup !== municipalityTab) return false;
      }
      return matchesContactQuery(c, localQuery);
    });
  }, [contacts, localQuery, isMunicipalityCategory, municipalityTab]);

  const hasContacts = contacts.length > 0 || isTransportCategory;
  const isHospitalCategory = category.id === 'hospital';
  const isAmbulanceCategory = category.id === 'ambulance';
  const showOfficialWarningBox =
    category.id === 'police' ||
    category.id === 'fire' ||
    category.id === 'electricity' ||
    category.id === 'municipality' ||
    category.id === 'other';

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
              {category.title}
            </h1>
            <p className="truncate text-[12.5px] sm:text-[13.5px] font-medium leading-[1.35] text-white/90">
              {isTransportCategory
                ? 'ট্রেন সময়সূচি, বাস ও প্রাইভেট কার • ভৈরব'
                : isBloodCategory && contacts.length === 0
                  ? 'স্বেচ্ছায় রক্তদান ও জীবন বাঁচানোর উদ্যোগ • ভৈরব'
                  : hasContacts
                    ? `মোট ${toBengaliCount(contacts.length)}টি যাচাইকৃত তালিকা • ভৈরব`
                    : 'শীঘ্রই যাচাইকৃত নম্বর যুক্ত করা হবে'}
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-3.5 py-3.5 pb-[110px] sm:px-6 sm:py-5 sm:pb-[120px]">
        {!hasContacts ? (
          isBloodCategory ? (
            <div className="rounded-[18px] border border-white bg-white p-5 sm:p-7 text-center ring-1 ring-slate-900/[0.045] shadow-[0_10px_22px_-4px_rgba(15,23,42,0.12),0_4px_9px_-2px_rgba(15,23,42,0.06)]">
              <div className="mx-auto flex h-13 w-13 items-center justify-center rounded-[15px] bg-gradient-to-br from-[#F05A66] to-[#D93845] text-white shadow-[0_6px_14px_-2px_rgba(217,56,69,0.42)]">
                <Droplets className="h-6.5 w-6.5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-[19px] sm:text-[21px] font-bold leading-[1.35] text-[#111827]">
                {BLOOD_DONOR_INFO.title}
              </h2>
              <p className="mx-auto mt-2 max-w-md text-[15px] sm:text-[16px] font-medium leading-[1.65] text-[#334155]">
                {BLOOD_DONOR_INFO.body}
              </p>
              <div className="mx-auto mt-4 max-w-md rounded-[14px] border border-[#FECDD3] bg-[#FFF1F2] px-4 py-3 text-[14px] sm:text-[15px] font-semibold leading-[1.6] text-[#9F1239]">
                {BLOOD_DONOR_INFO.actionNote}
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                {onOpenContact && (
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="inline-flex h-[44px] items-center justify-center gap-2 rounded-[13px] bg-gradient-to-r from-[#16A34A] to-[#15803D] px-5 text-[14.5px] font-bold text-white shadow-[0_5px_14px_-2px_rgba(22,163,74,0.4)] transition-all hover:brightness-105 active:scale-[0.98]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>যোগাযোগ পাতায় যান</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex h-[44px] items-center justify-center rounded-[13px] border border-slate-200 bg-white px-5 text-[14.5px] font-semibold text-[#475569] transition-colors hover:bg-slate-50"
                >
                  হোমপেজে ফিরুন
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-[18px] border border-white bg-white p-6 sm:p-7 text-center ring-1 ring-slate-900/[0.045] shadow-[0_10px_22px_-4px_rgba(15,23,42,0.12),0_4px_9px_-2px_rgba(15,23,42,0.06)]">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[13px] bg-gradient-to-br from-[#5274A3] to-[#1F3558] text-white shadow-[0_6px_14px_-2px_rgba(31,53,88,0.4)]">
                <Clock className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-[18px] font-bold leading-[1.4] text-[#111827]">
                শীঘ্রই যাচাইকৃত নম্বর যুক্ত করা হবে
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-[14px] sm:text-[15px] font-normal leading-[1.6] text-[#475569]">
                সঠিক ও নির্ভুল তথ্য নিশ্চিত করতে “{category.title}” বিভাগের
                ভৈরবের স্থানীয় নম্বরগুলো যাচাই করে যুক্ত করা হচ্ছে। তাৎক্ষণিক
                জরুরি প্রয়োজনে জাতীয় জরুরি সেবা{' '}
                <span className="font-phone font-bold text-[#1B2A41]">999</span>
                -এ কল করতে পারেন।
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href="tel:999"
                  className="inline-flex h-[42px] items-center justify-center gap-2 rounded-[13px] bg-gradient-to-r from-[#E24A4A] to-[#D13A3A] px-5 text-[14.5px] font-bold text-white shadow-[0_5px_14px_-2px_rgba(217,72,72,0.4)] transition-all hover:brightness-105 active:scale-[0.98]"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>কল করুন (999)</span>
                </a>
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex h-[42px] items-center justify-center rounded-[13px] border border-slate-200 bg-white px-5 text-[14.5px] font-semibold text-[#475569] transition-colors hover:bg-slate-50"
                >
                  হোম স্ক্রিনে ফিরুন
                </button>
              </div>
            </div>
          )
        ) : (
          <>
            {contacts.length > 1 && (
              <div className="relative mb-3 sm:mb-3.5">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={localQuery}
                  onChange={(e) => setLocalQuery(e.target.value)}
                  placeholder={`${category.title} তালিকায় নাম, এলাকা বা নম্বর খুঁজুন...`}
                  aria-label={`${category.title} তালিকায় খুঁজুন`}
                  className="h-[39px] sm:h-[40px] w-full rounded-[13px] border border-slate-200/85 bg-white py-1.5 pr-9 pl-10 text-[14px] text-[#1E293B] placeholder:text-[#94A3B8] shadow-[0_5px_14px_-4px_rgba(15,23,42,0.09),0_2px_4px_rgba(15,23,42,0.03)] transition-all focus:border-[#1B2A41]/30 focus:outline-none focus:ring-2 focus:ring-[#1B2A41]/12"
                />
                {localQuery && (
                  <button
                    type="button"
                    onClick={() => setLocalQuery('')}
                    aria-label="অনুসন্ধান মুছুন"
                    className="absolute top-1/2 right-1 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-slate-100 hover:text-[#475569]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}

            {/* Dedicated Rail / Bus / Private Car view for যাতায়াত */}
            {isTransportCategory ? (
              <TransportView
                carContacts={contacts}
                localQuery={localQuery}
                onClearQuery={() => setLocalQuery('')}
                copiedId={copiedId}
                onCopy={onCopy}
              />
            ) : (
              <>
                {/* 3 Horizontal Sub-Section Buttons below Search Bar for পৌরসভা ও উপজেলা সেবা */}
                {isMunicipalityCategory && (
                  <div
                    role="tablist"
                    aria-label="পৌরসভা, উপজেলা ও ভূমি সেবা বিভাগসমূহ"
                    className="mb-3 sm:mb-3.5 grid grid-cols-3 gap-2"
                  >
                    {MUNICIPALITY_SUB_TABS.map((tab) => {
                      const isActive =
                        !localQuery.trim() && municipalityTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => {
                            setMunicipalityTab(tab.id);
                            if (localQuery) setLocalQuery('');
                          }}
                          className={`flex h-[40px] sm:h-[44px] items-center justify-center rounded-[12px] px-1.5 text-[12.5px] sm:text-[14px] font-bold whitespace-nowrap transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3154] ${
                            isActive
                              ? 'bg-gradient-to-r from-[#1E355C] to-[#172947] text-white shadow-[0_6px_14px_-3px_rgba(23,41,71,0.38)] ring-1 ring-[#EBC475]/40'
                              : 'border border-white bg-white text-[#1E293B] ring-1 ring-slate-900/[0.05] shadow-[0_6px_14px_-4px_rgba(15,23,42,0.1)] hover:bg-slate-50'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Compact crisp blue notice box right below the search bar for Hospitals & Clinics */}
                {isHospitalCategory && (
                  <div
                    role="note"
                    className="mb-3.5 flex items-start gap-2.5 rounded-[14px] border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-2.5 text-[#1E3A8A] shadow-[0_6px_16px_-4px_rgba(37,99,235,0.14)]"
                  >
                    <div className="mt-0.5 flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#1D4ED8]">
                      <Info className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <p className="text-[13px] sm:text-[14px] font-semibold leading-[1.5] text-[#1E3A8A]">
                      জরুরি মুহূর্তে রোগী নেওয়ার আগে কল করে ডাক্তার ও সিট থাকার
                      বিষয়টি নিশ্চিত হয়ে নিন। কোনো নম্বর বন্ধ বা পরিবর্তিত হলে
                      অনুগ্রহ করে আমাদের জানান।
                    </p>
                  </div>
                )}

                {/* Compact crisp blue warning notice box for Police, Fire, Electricity, Municipality & Gov Hotlines */}
                {showOfficialWarningBox && (
                  <div
                    role="note"
                    className="mb-3.5 flex items-start gap-2.5 rounded-[14px] border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-2.5 text-[#1E3A8A] shadow-[0_6px_16px_-4px_rgba(37,99,235,0.14)]"
                  >
                    <div className="mt-0.5 flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#1D4ED8]">
                      <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <p className="text-[13px] sm:text-[14px] font-semibold leading-[1.5] text-[#1E3A8A]">
                      জরুরি মুহূর্তে সঠিক নম্বরে কল করুন এবং অপ্রয়োজনীয় বা
                      বিভ্রান্তিকর কল করা থেকে বিরত থাকুন। নম্বরগুলো সরকারি তালিকা
                      থেকে সংগৃহীত, তাই কোনো নম্বর পরিবর্তিত বা বন্ধ মনে হলে আমাদের
                      তথ্য দিয়ে সাহায্য করুন।
                    </p>
                  </div>
                )}

                {/* Compact crisp blue warning notice box for Ambulance */}
                {isAmbulanceCategory && (
                  <div
                    role="note"
                    className="mb-3.5 flex items-start gap-2.5 rounded-[14px] border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-2.5 text-[#1E3A8A] shadow-[0_6px_16px_-4px_rgba(37,99,235,0.14)]"
                  >
                    <div className="mt-0.5 flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#1D4ED8]">
                      <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <p className="text-[13px] sm:text-[14px] font-semibold leading-[1.5] text-[#1E3A8A]">
                      সতর্কতা: রোগী বা জরুরি প্রয়োজন ছাড়া অযথা কল করে চালক বা
                      মালিককে বিরক্ত করবেন না। নম্বর বন্ধ বা পরিবর্তন হলে আমাদেরকে
                      তথ্য দিয়ে সাহায্য করবেন।
                    </p>
                  </div>
                )}

                {filteredContacts.length > 0 ? (
                  <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-3.5">
                    {filteredContacts.map((contact) => (
                      <ContactCard
                        key={contact.id}
                        contact={contact}
                        copiedId={copiedId}
                        onCopy={onCopy}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-[17px] border border-white bg-white p-7 text-center shadow-[0_10px_22px_-4px_rgba(15,23,42,0.1)]">
                    <p className="text-[16.5px] font-bold text-[#1E293B]">
                      কোনো যোগাযোগ খুঁজে পাওয়া যায়নি
                    </p>
                    <p className="mt-1.5 text-[14px] text-[#64748B]">
                      “{localQuery}” দিয়ে এই বিভাগে কোনো তথ্য পাওয়া যায়নি। অন্য শব্দ
                      লিখে চেষ্টা করুন।
                    </p>
                    <button
                      type="button"
                      onClick={() => setLocalQuery('')}
                      className="mt-4 inline-flex h-[42px] items-center justify-center rounded-[13px] bg-[#1C3154] px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#243D66]"
                    >
                      সব নম্বর দেখুন
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
}
