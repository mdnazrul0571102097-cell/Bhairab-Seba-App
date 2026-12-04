import {App as CapApp} from '@capacitor/app';
import {Capacitor} from '@capacitor/core';
import {
  ChevronRight,
  Info,
  MessageCircle,
  PhoneCall,
  Search,
  X,
} from 'lucide-react';
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {AboutBhairabView} from './components/AboutBhairabView';
import {CategoryIcon} from './components/CategoryIcon';
import {CategoryView} from './components/CategoryView';
import {ContactCard} from './components/ContactCard';
import {ContactSupportView} from './components/ContactSupportView';
import {FloatingSosButton} from './components/FloatingSosButton';
import {PWAInstallButton} from './components/PWAInstallButton';
import {PrivacyPolicyView} from './components/PrivacyPolicyView';
import {SosView} from './components/SosView';
import {
  ABOUT_BHAIRAB,
  BHAIRAB_CONTACTS,
  CONTACT_SUPPORT,
  matchesContactQuery,
  SERVICE_CATEGORIES,
  toBengaliCount,
  type CategoryId,
} from './data/bhairabContacts';
import {
  isValidSosPhone,
  loadSosContacts,
  triggerSosEmergency,
  type SosContactsTuple,
} from './services/sosService';

const APP_LOGO_PATH = '/app-icon.png';
const HEADER_BANNER_PATH = '/header-bridges.jpg';

type ActiveScreen =
  | {type: 'home'}
  | {type: 'category'; categoryId: CategoryId}
  | {type: 'about'}
  | {type: 'contact'}
  | {type: 'sos'}
  | {type: 'privacy'};

const CARD_TITLE_LINES: Partial<Record<CategoryId, [string, string]>> = {
  hospital: ['হাসপাতাল ও', 'ক্লিনিক'],
  municipality: ['পৌরসভা ও', 'উপজেলা সেবা'],
};

export default function App() {
  const [screen, setScreen] = useState<ActiveScreen>({type: 'home'});
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [sosContacts, setSosContacts] = useState<SosContactsTuple>([
    '',
    '',
    '',
  ]);

  const screenRef = useRef<ActiveScreen>(screen);
  const searchQueryRef = useRef<string>(searchQuery);
  const sosContactsRef = useRef<SosContactsTuple>(sosContacts);
  const copyTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    void loadSosContacts().then(setSosContacts);
  }, []);

  useEffect(() => {
    screenRef.current = screen;
  }, [screen]);

  useEffect(() => {
    searchQueryRef.current = searchQuery;
  }, [searchQuery]);

  useEffect(() => {
    sosContactsRef.current = sosContacts;
  }, [sosContacts]);

  // Sync Android hardware back button (Capacitor) & Web browser back button
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const state = event.state as ActiveScreen | null;
      if (state && state.type) {
        setScreen(state);
      } else {
        setScreen({type: 'home'});
      }
      window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
    };

    window.addEventListener('popstate', handlePopState);

    let capBackHandle: {remove: () => Promise<void>} | null = null;
    if (Capacitor.isNativePlatform()) {
      void CapApp.addListener('backButton', () => {
        if (screenRef.current.type !== 'home') {
          setScreen({type: 'home'});
          window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
          return;
        }
        if (searchQueryRef.current.trim().length > 0) {
          setSearchQuery('');
          return;
        }
        void CapApp.exitApp();
      }).then((handle) => {
        capBackHandle = handle;
      });
    }

    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (capBackHandle) {
        void capBackHandle.remove();
      }
    };
  }, []);

  const navigateTo = useCallback((next: ActiveScreen) => {
    setScreen(next);
    if (!Capacitor.isNativePlatform()) {
      window.history.pushState(next, '');
    }
    window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
  }, []);

  const navigateHome = useCallback(() => {
    setScreen({type: 'home'});
    if (
      !Capacitor.isNativePlatform() &&
      window.history.state &&
      window.history.state.type !== 'home'
    ) {
      window.history.back();
    } else {
      window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
    }
  }, []);

  const showToast = useCallback((message: string, durationMs = 2400) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(
      () => setToastMessage(null),
      durationMs,
    );
  }, []);

  const handleCopyPhone = useCallback(
    async (phone: string, id: string) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(phone);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = phone;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.focus();
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }
      } catch {
        const textarea = document.createElement('textarea');
        textarea.value = phone;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      setCopiedId(id);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedId(null), 1800);
      showToast(`নম্বর কপি হয়েছে: ${phone}`, 2200);
    },
    [showToast],
  );

  const hasSavedSosContacts = useMemo(
    () => sosContacts.some((n) => isValidSosPhone(n)),
    [sosContacts],
  );

  const handleTriggerSos = useCallback(async (): Promise<boolean> => {
    const current = sosContactsRef.current;
    const validNumbers = current.filter((n) => isValidSosPhone(n));
    if (validNumbers.length === 0) {
      showToast('আগে জরুরি ৩টি নম্বর সেভ করুন', 2800);
      navigateTo({type: 'sos'});
      return false;
    }

    const res = await triggerSosEmergency(current);
    if (res.permissionMissing) {
      showToast('SMS পাঠানোর অনুমতি নেই — অনুগ্রহ করে Allow দিন', 3200);
      navigateTo({type: 'sos'});
      return false;
    }

    if (res.isNative) {
      if (res.sentCount > 0) {
        showToast(
          res.hasLocation
            ? `✓ ${toBengaliCount(res.sentCount)}টি নম্বরে লোকেশনসহ SOS SMS পাঠানো হয়েছে`
            : `✓ ${toBengaliCount(res.sentCount)}টি নম্বরে জরুরি SOS SMS পাঠানো হয়েছে`,
          4000,
        );
        return true;
      }
      if (res.fallbackOpened) {
        showToast(
          'সরাসরি SMS আটকে গেছে — মেসেজ অ্যাপ খুলে দেওয়া হয়েছে, Send বাটনে চাপ দিন',
          4200,
        );
        return false;
      }
      showToast('SMS পাঠানো যায়নি। সিম ব্যালেন্স ও ডিফল্ট SMS সিম যাচাই করুন', 3800);
      return false;
    }

    showToast(
      'ওয়েব প্রিভিউতে আসল SMS যায় না — ফোনের Android অ্যাপে (APK) ২ সেকেন্ড চেপে ধরলে SMS যাবে',
      3800,
    );
    return true;
  }, [navigateTo, showToast]);

  const categoryMap = useMemo(() => {
    return new Map(SERVICE_CATEGORIES.map((c) => [c.id, c]));
  }, []);

  const primaryCategories = useMemo(
    () => SERVICE_CATEGORIES.filter((c) => c.id !== 'other'),
    [],
  );

  const hotlineCategory = useMemo(
    () => SERVICE_CATEGORIES.find((c) => c.id === 'other'),
    [],
  );

  const globalSearchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return BHAIRAB_CONTACTS.filter((contact) => {
      const catTitle = categoryMap.get(contact.category)?.title ?? '';
      return matchesContactQuery(contact, searchQuery, catTitle);
    });
  }, [searchQuery, categoryMap]);

  const isSearching = searchQuery.trim().length > 0;

  const renderActiveScreen = () => {
    if (screen.type === 'sos') {
      return (
        <SosView
          savedContacts={sosContacts}
          onContactsUpdated={setSosContacts}
          onToast={(msg) => showToast(msg, 2600)}
          onBack={navigateHome}
        />
      );
    }

    if (screen.type === 'category') {
      const activeCategory = categoryMap.get(screen.categoryId);
      if (activeCategory) {
        const contacts = BHAIRAB_CONTACTS.filter(
          (c) => c.category === activeCategory.id,
        );
        return (
          <CategoryView
            category={activeCategory}
            contacts={contacts}
            copiedId={copiedId}
            onCopy={handleCopyPhone}
            onBack={navigateHome}
            onOpenContact={() => navigateTo({type: 'contact'})}
          />
        );
      }
    }

    if (screen.type === 'contact') {
      return <ContactSupportView onBack={navigateHome} />;
    }

    if (screen.type === 'privacy') {
      return <PrivacyPolicyView onBack={navigateHome} />;
    }

    if (screen.type === 'about') {
      return (
        <AboutBhairabView
          logoSrc={APP_LOGO_PATH}
          onBack={navigateHome}
          onOpenPrivacy={() => navigateTo({type: 'privacy'})}
        />
      );
    }

    return (
      <div className="min-h-dvh bg-[#EEF1F6]">
      {/* 1. Compact & Brighter Bhairab Bridges Header Banner */}
      <header className="relative overflow-hidden rounded-b-[22px] bg-[#1C3154] shadow-[0_8px_24px_-6px_rgba(15,23,42,0.28)]">
        {/* Subtle Bhairab Bridges Backdrop (10% lighter/clearer) */}
        <img
          src={HEADER_BANNER_PATH}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-75 brightness-110"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#172B4B]/54 via-[#1F3861]/34 to-[#142644]/64"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="absolute top-2.5 left-3 sm:left-5">
            <PWAInstallButton />
          </div>

          <div className="absolute top-2.5 right-3 sm:right-5">
            <button
              type="button"
              onClick={() => navigateTo({type: 'contact'})}
              className="inline-flex items-center gap-1.5 rounded-[11px] border border-[#93C5FD]/35 bg-[#0F234A]/95 px-2.5 py-1.5 sm:px-3.5 sm:py-1.5 text-[12px] sm:text-[13.5px] font-bold text-white shadow-[0_3px_10px_rgba(7,16,36,0.45)] backdrop-blur-[2px] transition-all hover:bg-[#0B1B3B] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBC475]"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{CONTACT_SUPPORT.buttonLabel}</span>
            </button>
          </div>

          <div className="flex flex-col items-center text-center">
            <h1 className="text-[27px] sm:text-[31px] font-bold leading-[1.2] text-[#EBC475] drop-shadow-[0_2px_8px_rgba(0,0,0,0.42)]">
              ভৈরব সেবা
            </h1>
            <p className="mt-1 text-[13.5px] sm:text-[15px] font-semibold leading-[1.35] text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
              জরুরি প্রয়োজনে ভৈরব সেবা আপনার পাশে
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-3.5 sm:px-6">
        {/* 2. Ultra-Slim Sleek Search Bar */}
        <section
          aria-label="জরুরি নম্বর অনুসন্ধান"
          className="mt-2.5 mb-2.5 sm:mt-3 sm:mb-3"
        >
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="সেবার নাম, সমস্যা, এলাকা বা নম্বর"
              aria-label="সেবার নাম, সমস্যা, এলাকা বা নম্বর খুঁজুন"
              className="h-[38px] sm:h-[40px] w-full rounded-[13px] border border-slate-200/85 bg-white py-1.5 pr-9 pl-10 text-[14px] font-normal leading-[1.35] text-[#1E293B] placeholder:text-[#94A3B8] shadow-[0_5px_14px_-4px_rgba(15,23,42,0.09),0_2px_4px_rgba(15,23,42,0.03)] transition-all focus:border-[#1B2A41]/30 focus:outline-none focus:ring-2 focus:ring-[#1B2A41]/12"
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="অনুসন্ধান মুছুন"
                className="absolute top-1/2 right-1 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-slate-100 hover:text-[#475569]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </section>

        {/* Search Results Mode */}
        {isSearching ? (
          <section aria-label="অনুসন্ধানের ফলাফল" className="pb-[110px] sm:pb-[120px]">
            <div className="mb-3.5 flex items-baseline justify-between gap-2">
              <h2 className="text-[20px] font-bold leading-[1.4] text-[#1E293B]">
                অনুসন্ধানের ফলাফল
              </h2>
              <span className="text-[13.5px] font-medium leading-[1.5] text-[#64748B]">
                মোট {toBengaliCount(globalSearchResults.length)}টি নম্বর
              </span>
            </div>

            {globalSearchResults.length > 0 ? (
              <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2 lg:gap-4">
                {globalSearchResults.map((contact) => (
                  <ContactCard
                    key={contact.id}
                    contact={contact}
                    categoryLabel={categoryMap.get(contact.category)?.title}
                    copiedId={copiedId}
                    onCopy={handleCopyPhone}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-[18px] border border-white bg-white p-8 text-center shadow-[0_10px_24px_-4px_rgba(15,23,42,0.1)]">
                <p className="text-[17px] font-bold text-[#1E293B]">
                  কোনো সেবা বা নম্বর পাওয়া যায়নি
                </p>
                <p className="mt-1.5 text-[14.5px] text-[#475569]">
                  “{searchQuery}” এর সাথে মিলে এমন কোনো যাচাইকৃত নম্বর এখনো
                  যুক্ত নেই।
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-[14px] border border-slate-200 bg-white px-4 py-2 text-[15px] font-semibold text-[#475569] hover:bg-slate-50"
                  >
                    মূল তালিকায় ফিরুন
                  </button>
                  <a
                    href="tel:999"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[14px] bg-[#D94848] px-4 py-2 text-[15px] font-semibold text-white hover:bg-[#C43C3C]"
                  >
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    <span>কল করুন (999)</span>
                  </a>
                </div>
              </div>
            )}
          </section>
        ) : (
          <div className="space-y-2.5 pb-[106px] sm:pb-[116px]">
            {/* 3. Main 8-Card Floating Grid — Sleeker Reduced Height Matching Mockup */}
            <section aria-label="জরুরি সেবাসমূহ">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                {primaryCategories.map((cat) => {
                  const twoLines = CARD_TITLE_LINES[cat.id];
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() =>
                        navigateTo({type: 'category', categoryId: cat.id})
                      }
                      className="group flex h-[60px] sm:h-[66px] items-center gap-2 sm:gap-2.5 rounded-[16px] border border-white bg-white px-2.5 sm:px-3 py-2 text-left ring-1 ring-slate-900/[0.045] shadow-[0_8px_18px_-4px_rgba(15,23,42,0.12),0_3px_8px_-2px_rgba(15,23,42,0.05)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_12px_22px_-4px_rgba(15,23,42,0.16),0_5px_12px_-2px_rgba(15,23,42,0.08)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A41]"
                    >
                      <CategoryIcon categoryId={cat.id} size="sm" />
                      {twoLines ? (
                        <h2 className="min-w-0 flex-1 text-center text-[13px] sm:text-[14.5px] font-bold leading-[1.25] text-[#111827]">
                          <span className="block whitespace-nowrap">
                            {twoLines[0]}
                          </span>
                          <span className="block whitespace-nowrap">
                            {twoLines[1]}
                          </span>
                        </h2>
                      ) : (
                        <h2 className="min-w-0 flex-1 text-center text-[13px] sm:text-[14.5px] font-bold leading-[1.25] whitespace-nowrap text-[#111827]">
                          {cat.title}
                        </h2>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 4. Compact 999 Emergency Card (30%+ shorter horizontal floating card, no colored left border) */}
            <section
              aria-label="জাতীয় জরুরি সেবা ৯৯৯"
              className="rounded-[17px] border border-white bg-white px-3.5 py-2.5 sm:px-5 sm:py-3.5 ring-1 ring-slate-900/[0.045] shadow-[0_10px_22px_-4px_rgba(15,23,42,0.13),0_4px_9px_-2px_rgba(15,23,42,0.06)]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="truncate text-[14.5px] sm:text-[16.5px] font-bold leading-[1.3] text-[#111827]">
                    জরুরী বিপদে কল করুন
                  </h2>
                  <p className="mt-0.5 text-[12.5px] sm:text-[14px] font-medium leading-[1.35] text-[#475569]">
                    জাতীয় হেল্পলাইন{' '}
                    <span className="font-phone font-bold text-[#111827]">
                      999
                    </span>
                  </p>
                </div>

                <a
                  href="tel:999"
                  className="inline-flex h-[38px] sm:h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-[12px] bg-gradient-to-r from-[#E24A4A] to-[#D13A3A] px-3 sm:px-4 text-[13px] sm:text-[14.5px] font-bold text-white shadow-[0_5px_14px_-2px_rgba(217,72,72,0.42)] transition-all hover:brightness-105 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94848]"
                >
                  <PhoneCall className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>কল করুন</span>
                </a>
              </div>
            </section>

            {/* 5. সরকারি হটলাইন Card — Positioned directly BELOW 999 */}
            {hotlineCategory && (
              <section aria-label={hotlineCategory.title}>
                <button
                  type="button"
                  onClick={() =>
                    navigateTo({type: 'category', categoryId: hotlineCategory.id})
                  }
                  className="group flex min-h-[68px] w-full items-center justify-between gap-3.5 rounded-[17px] border border-white bg-white px-3.5 py-3 text-left ring-1 ring-slate-900/[0.045] shadow-[0_10px_22px_-4px_rgba(15,23,42,0.13),0_4px_9px_-2px_rgba(15,23,42,0.06)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_14px_26px_-4px_rgba(15,23,42,0.17),0_5px_12px_-2px_rgba(15,23,42,0.08)] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#624FC6]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <CategoryIcon categoryId={hotlineCategory.id} size="sm" />
                    <div className="min-w-0">
                      <h2 className="text-[15.5px] sm:text-[16.5px] font-bold leading-[1.3] text-[#111827]">
                        {hotlineCategory.title}
                      </h2>
                      <p className="mt-0.5 text-[13px] font-medium leading-[1.4] text-[#64748B]">
                        {hotlineCategory.shortNote}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#624FC6] transition-all group-hover:translate-x-0.5 group-hover:bg-[#624FC6] group-hover:text-white"
                  >
                    <ChevronRight className="h-4.5 w-4.5" />
                  </span>
                </button>
              </section>
            )}

            {/* 6. About Bhairab Entry Card — Preserved Soft Blue-Teal Theme with Premium Floating Shadow */}
            <section aria-label="ভৈরব পরিচিতি">
              <button
                type="button"
                onClick={() => navigateTo({type: 'about'})}
                className="group flex min-h-[68px] w-full items-center justify-between gap-3.5 rounded-[17px] border border-[#BFDBFE]/85 bg-gradient-to-r from-[#EFF6FF] via-[#F0F9FF] to-[#ECFEFF] px-3.5 py-3 text-left shadow-[0_10px_22px_-4px_rgba(2,132,199,0.18),0_4px_9px_-2px_rgba(15,23,42,0.06)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#93C5FD] hover:shadow-[0_14px_26px_-4px_rgba(2,132,199,0.24),0_5px_12px_-2px_rgba(15,23,42,0.08)] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-[12px] bg-gradient-to-br from-[#38BDF8] to-[#0284C7] text-white shadow-[0_6px_14px_-2px_rgba(2,132,199,0.42)] ring-1 ring-inset ring-white/30">
                    <Info className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[16px] font-bold leading-[1.35] text-[#0F294A]">
                      {ABOUT_BHAIRAB.title}
                    </h3>
                    <p className="mt-0.5 truncate text-[13px] font-medium leading-[1.45] text-[#1E3A5F]">
                      {ABOUT_BHAIRAB.homeSubtitle}
                    </p>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/90 text-[#0284C7] shadow-xs ring-1 ring-[#93C5FD]/60 transition-all group-hover:translate-x-0.5 group-hover:bg-[#0284C7] group-hover:text-white"
                >
                  <ChevronRight className="h-4.5 w-4.5" />
                </span>
              </button>
            </section>

          </div>
        )}
      </main>
    </div>
    );
  };

  return (
    <>
      {renderActiveScreen()}

      {/* Persistent Floating SOS Button across ALL pages */}
      <FloatingSosButton
        hasSavedContacts={hasSavedSosContacts}
        onOpenSosPage={() => {
          if (screen.type !== 'sos') {
            navigateTo({type: 'sos'});
          }
        }}
        onTriggerSos={handleTriggerSos}
        onEarlyRelease={() =>
          showToast('SMS পাঠাতে SOS বাটন ২ সেকেন্ড চেপে ধরে রাখুন', 2400)
        }
      />

      {/* Non-intrusive Confirmation Toast positioned cleanly above SOS button */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-[86px] left-4 z-50 mx-auto max-w-sm rounded-[14px] bg-[#1B2A41] px-4 py-3 text-center text-[14.5px] font-medium text-[#F7F5F0] shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </>
  );
}
