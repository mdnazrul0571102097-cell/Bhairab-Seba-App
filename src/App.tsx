import {
  ChevronRight,
  Info,
  PhoneCall,
  Search,
  X,
} from 'lucide-react';
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {AboutBhairabView} from './components/AboutBhairabView';
import {CATEGORY_THEME, CategoryIcon} from './components/CategoryIcon';
import {CategoryView} from './components/CategoryView';
import {ContactCard} from './components/ContactCard';
import {PWAInstallButton} from './components/PWAInstallButton';
import {
  ABOUT_BHAIRAB,
  BHAIRAB_CONTACTS,
  matchesContactQuery,
  SERVICE_CATEGORIES,
  toBengaliCount,
  type CategoryId,
} from './data/bhairabContacts';

const APP_LOGO_PATH = '/app-icon.png';

type ActiveScreen =
  | {type: 'home'}
  | {type: 'category'; categoryId: CategoryId}
  | {type: 'about'};

export default function App() {
  const [screen, setScreen] = useState<ActiveScreen>({type: 'home'});
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [logoFailed, setLogoFailed] = useState(false);

  const copyTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Sync browser/Android hardware back button with in-app navigation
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
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = useCallback((next: ActiveScreen) => {
    setScreen(next);
    window.history.pushState(next, '');
    window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
  }, []);

  const navigateHome = useCallback(() => {
    setScreen({type: 'home'});
    if (window.history.state && window.history.state.type !== 'home') {
      window.history.back();
    } else {
      window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
    }
  }, []);

  const handleCopyPhone = useCallback(async (phone: string, id: string) => {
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
    setToastMessage(`নম্বর কপি হয়েছে: ${phone}`);

    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);

    copyTimerRef.current = window.setTimeout(() => setCopiedId(null), 1800);
    toastTimerRef.current = window.setTimeout(
      () => setToastMessage(null),
      2200,
    );
  }, []);

  const categoryMap = useMemo(() => {
    return new Map(SERVICE_CATEGORIES.map((c) => [c.id, c]));
  }, []);

  const globalSearchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return BHAIRAB_CONTACTS.filter((contact) => {
      const catTitle = categoryMap.get(contact.category)?.title ?? '';
      return matchesContactQuery(contact, searchQuery, catTitle);
    });
  }, [searchQuery, categoryMap]);

  const isSearching = searchQuery.trim().length > 0;

  // Inner Category Screen
  if (screen.type === 'category') {
    const activeCategory = categoryMap.get(screen.categoryId);
    if (activeCategory) {
      const contacts = BHAIRAB_CONTACTS.filter(
        (c) => c.category === activeCategory.id,
      );
      return (
        <>
          <CategoryView
            category={activeCategory}
            contacts={contacts}
            copiedId={copiedId}
            onCopy={handleCopyPhone}
            onBack={navigateHome}
          />
          {toastMessage && (
            <div
              role="status"
              aria-live="polite"
              className="fixed right-4 bottom-5 left-4 z-50 mx-auto max-w-sm rounded-[14px] bg-[#1B2A41] px-4 py-3 text-center text-[15px] font-medium text-[#F7F5F0] shadow-lg"
            >
              {toastMessage}
            </div>
          )}
        </>
      );
    }
  }

  // About Bhairab Screen
  if (screen.type === 'about') {
    return (
      <AboutBhairabView logoSrc={APP_LOGO_PATH} onBack={navigateHome} />
    );
  }

  // Home Screen
  return (
    <div className="min-h-dvh bg-[#F7F5F0] pb-safe">
      {/* 1. Compact Header (#1B2A41) with warm gold title & matching warm gold subtitle */}
      <header className="rounded-b-[20px] bg-[#1B2A41] py-3 sm:py-3.5 shadow-[0_6px_18px_rgba(27,42,65,0.12)]">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            {!logoFailed ? (
              <img
                src={APP_LOGO_PATH}
                alt="ভৈরব সেবা লোগো"
                referrerPolicy="no-referrer"
                onError={() => setLogoFailed(true)}
                className="h-14 w-14 sm:h-15 sm:w-15 shrink-0 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.22)]"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-12 w-12 sm:h-13 sm:w-13 shrink-0 items-center justify-center rounded-full bg-[#D94848] text-white ring-2 ring-[#C9A86A]/55"
              >
                <PhoneCall className="h-6 w-6" />
              </div>
            )}

            <div className="min-w-0">
              <h1 className="truncate text-[26px] sm:text-[28px] font-bold leading-[1.35] text-[#C9A86A]">
                ভৈরব সেবা
              </h1>
              <p className="truncate text-[14.5px] sm:text-[15.5px] font-medium leading-[1.45] text-[#C9A86A]">
                ভৈরবের জরুরি সেবা, এক ক্লিকেই পাশে
              </p>
            </div>
          </div>

          <PWAInstallButton />
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* 2. Search Bar placed cleanly BELOW the header */}
        <section
          aria-label="জরুরি নম্বর অনুসন্ধান"
          className="mt-3.5 mb-4 sm:mt-4 sm:mb-5"
        >
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#94A3B8]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="সেবার নাম, সমস্যা, এলাকা বা নম্বর খুঁজুন..."
              aria-label="সেবার নাম, সমস্যা, এলাকা বা নম্বর খুঁজুন"
              className="min-h-[52px] w-full rounded-[16px] border border-[#E8E4DC] bg-white py-3 pr-12 pl-12 text-[15.5px] font-normal leading-[1.5] text-[#1E293B] placeholder:text-[#94A3B8] shadow-[0_4px_14px_rgba(27,42,65,0.05)] transition-all focus:border-[#1B2A41]/35 focus:outline-none focus:ring-2 focus:ring-[#1B2A41]/10"
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="অনুসন্ধান মুছুন"
                className="absolute top-1/2 right-1.5 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-xl text-[#94A3B8] hover:bg-[#F7F5F0] hover:text-[#475569]"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        </section>

        {/* Search Results Mode */}
        {isSearching ? (
          <section aria-label="অনুসন্ধানের ফলাফল" className="pb-6">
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
              <div className="rounded-[16px] border border-[#E8E4DC] bg-white p-8 text-center shadow-[0_4px_14px_rgba(27,42,65,0.04)]">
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
                    className="inline-flex min-h-[46px] items-center justify-center rounded-[14px] border border-[#E2DDD3] bg-white px-4 py-2 text-[15px] font-semibold text-[#475569] hover:bg-[#F7F5F0]"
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
          <div className="space-y-4 pb-4">
            {/* 3. Category Grid — Compact cards with Icon on left, Title on right, সরকারি হটলাইন anchored at the bottom */}
            <section aria-label="জরুরি সেবাসমূহ">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5">
                {SERVICE_CATEGORIES.map((cat) => {
                  const theme = CATEGORY_THEME[cat.id];
                  const isBottomFullCard = cat.id === 'other';

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() =>
                        navigateTo({type: 'category', categoryId: cat.id})
                      }
                      className={`group flex flex-col overflow-hidden rounded-[15px] border border-[#E8E4DC] bg-white text-left shadow-[0_3px_12px_rgba(27,42,65,0.045)] transition-all duration-150 hover:border-[#D5CEC2] hover:shadow-[0_6px_18px_rgba(27,42,65,0.08)] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A41] ${
                        isBottomFullCard ? 'col-span-2 sm:col-span-1' : ''
                      }`}
                    >
                      {/* Colored top accent line */}
                      <div
                        className={`h-1 w-full shrink-0 ${theme.topBarClass}`}
                        aria-hidden="true"
                      />

                      <div
                        className={`flex flex-1 px-3 py-2.5 sm:px-3.5 sm:py-3 ${
                          isBottomFullCard
                            ? 'flex-row items-center justify-between gap-3 sm:flex-col sm:items-stretch sm:justify-between sm:gap-0'
                            : 'flex-col justify-between'
                        }`}
                      >
                        {isBottomFullCard ? (
                          <>
                            <div className="flex min-w-0 items-center gap-2.5 sm:gap-2.5">
                              <CategoryIcon categoryId={cat.id} size="sm" />
                              <div className="min-w-0 flex-1">
                                <h2 className="text-[15.5px] sm:text-[16.5px] font-semibold leading-[1.3] text-[#1E293B]">
                                  {cat.title}
                                </h2>
                                <p className="mt-0.5 text-[13px] font-normal leading-[1.4] text-[#475569] sm:hidden">
                                  {cat.shortNote}
                                </p>
                              </div>
                            </div>
                            <ChevronRight
                              className="h-4.5 w-4.5 shrink-0 text-[#7A6AC9] transition-transform group-hover:translate-x-0.5 sm:hidden"
                              aria-hidden="true"
                            />
                            <p className="mt-1.5 hidden text-[13.5px] font-normal leading-[1.45] text-[#475569] sm:block">
                              {cat.shortNote}
                            </p>
                          </>
                        ) : (
                          <>
                            {/* Icon on left + Headline/Title directly to the right of icon */}
                            <div className="flex items-center gap-2 sm:gap-2.5">
                              <CategoryIcon categoryId={cat.id} size="sm" />
                              <h2 className="min-w-0 flex-1 text-[15px] sm:text-[16.5px] font-semibold leading-[1.3] text-[#1E293B]">
                                {cat.title}
                              </h2>
                            </div>

                            {/* Compact description below */}
                            <p className="mt-1.5 text-[12.5px] sm:text-[13.5px] font-normal leading-[1.4] text-[#475569]">
                              {cat.shortNote}
                            </p>
                          </>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 4. Emergency Banner (999) with thin red left border */}
            <section
              aria-label="জাতীয় জরুরি সেবা ৯৯৯"
              className="rounded-[16px] border border-[#E8E4DC] border-l-[3px] border-l-[#D94848] bg-white p-4 sm:p-5 shadow-[0_4px_14px_rgba(27,42,65,0.05)]"
            >
              <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-[17px] sm:text-[18px] font-bold leading-[1.45] text-[#1E293B]">
                    তাৎক্ষণিক বিপদে টোল-ফ্রি হেল্পলাইন
                  </h2>
                  <p className="mt-0.5 text-[15px] font-medium leading-[1.55] text-[#475569]">
                    জাতীয় জরুরি সেবা —{' '}
                    <span className="font-phone font-semibold text-[#1E293B]">
                      999
                    </span>
                  </p>
                </div>

                <a
                  href="tel:999"
                  className="inline-flex min-h-[48px] w-full sm:w-auto sm:min-w-[185px] items-center justify-center gap-2 rounded-[14px] bg-[#D94848] px-5 py-2.5 text-[16px] font-semibold text-white shadow-xs transition-all hover:bg-[#C43C3C] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94848]"
                >
                  <PhoneCall className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                  <span>কল করুন (999)</span>
                </a>
              </div>
            </section>

            {/* 5. About Bhairab Entry Card */}
            <section aria-label="ভৈরব পরিচিতি">
              <button
                type="button"
                onClick={() => navigateTo({type: 'about'})}
                className="group flex min-h-[72px] w-full items-center justify-between gap-3.5 rounded-[16px] border border-[#93C5FD]/80 border-l-[4px] border-l-[#0284C7] bg-gradient-to-r from-[#EFF6FF] via-[#F0F9FF] to-[#ECFEFF] p-4 text-left shadow-[0_4px_14px_rgba(2,132,199,0.09)] transition-all hover:border-[#60A5FA] hover:shadow-[0_6px_18px_rgba(2,132,199,0.14)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#0369A1] ring-1 ring-[#0284C7]/20">
                    <Info className="h-5.5 w-5.5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[17px] font-bold leading-[1.4] text-[#0F294A]">
                      {ABOUT_BHAIRAB.title}
                    </h3>
                    <p className="mt-0.5 truncate text-[14px] font-medium leading-[1.55] text-[#1E3A5F]">
                      {ABOUT_BHAIRAB.subtitle}
                    </p>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/85 text-[#0284C7] ring-1 ring-[#93C5FD]/70 transition-all group-hover:translate-x-0.5 group-hover:bg-[#0284C7] group-hover:text-white"
                >
                  <ChevronRight className="h-4.5 w-4.5" />
                </span>
              </button>
            </section>

            {/* Quiet Offline Footer */}
            <footer className="pt-1 pb-3 text-center text-[13.5px] font-medium leading-[1.6] text-[#64748B]">
              ভৈরব সেবা • ভৈরব উপজেলা, কিশোরগঞ্জ • ১০০% অফলাইন জরুরি ডিরেক্টরি
            </footer>
          </div>
        )}
      </main>

      {/* Non-intrusive Copy Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-5 left-4 z-50 mx-auto max-w-sm rounded-[14px] bg-[#1B2A41] px-4 py-3 text-center text-[15px] font-medium text-[#F7F5F0] shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
