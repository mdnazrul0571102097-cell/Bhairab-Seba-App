import {ArrowLeft, Clock, PhoneCall, Search, X} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  normalizeForSearch,
  toBengaliCount,
  type ContactEntry,
  type ServiceCategory,
} from '../data/bhairabContacts';
import {ContactCard} from './ContactCard';

interface CategoryViewProps {
  category: ServiceCategory;
  contacts: ContactEntry[];
  copiedId: string | null;
  onCopy: (phone: string, id: string) => void;
  onBack: () => void;
}

export function CategoryView({
  category,
  contacts,
  copiedId,
  onCopy,
  onBack,
}: CategoryViewProps) {
  const [localQuery, setLocalQuery] = useState('');

  const filteredContacts = useMemo(() => {
    const q = normalizeForSearch(localQuery);
    if (!q) return contacts;
    return contacts.filter((c) => {
      const haystack = normalizeForSearch(
        `${c.name} ${c.purposeOrIssue} ${c.area ?? ''} ${c.phone}`,
      );
      return haystack.includes(q);
    });
  }, [contacts, localQuery]);

  const hasContacts = contacts.length > 0;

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

          <div className="min-w-0 flex-1">
            <h1 className="truncate text-[21px] sm:text-[23px] font-bold leading-[1.35] text-[#C9A86A]">
              {category.title}
            </h1>
            <p className="truncate text-[13.5px] font-medium leading-[1.45] text-[#C9A86A]/90">
              {hasContacts
                ? `মোট ${toBengaliCount(contacts.length)}টি যাচাইকৃত নম্বর • ভৈরব`
                : 'শীঘ্রই যাচাইকৃত নম্বর যুক্ত করা হবে'}
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-4 pb-12 sm:px-6 sm:py-6">
        {!hasContacts ? (
          <div className="rounded-[16px] border border-[#E8E4DC] border-l-[3px] border-l-[#D94848] bg-white p-7 text-center shadow-[0_4px_14px_rgba(27,42,65,0.04)]">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B2A41]/10 text-[#1B2A41]">
              <Clock className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-[18.5px] font-bold leading-[1.45] text-[#1E293B]">
              শীঘ্রই যাচাইকৃত নম্বর যুক্ত করা হবে
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[15px] font-normal leading-[1.65] text-[#475569]">
              সঠিক ও নির্ভুল তথ্য নিশ্চিত করতে “{category.title}” বিভাগের
              ভৈরবের স্থানীয় নম্বরগুলো যাচাই করে যুক্ত করা হচ্ছে। তাৎক্ষণিক
              জরুরি প্রয়োজনে জাতীয় জরুরি সেবা{' '}
              <span className="font-phone font-semibold text-[#1B2A41]">
                999
              </span>
              -এ কল করতে পারেন।
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                href="tel:999"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[14px] bg-[#D94848] px-5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#C43C3C] active:scale-[0.98]"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>কল করুন (999)</span>
              </a>
              <button
                type="button"
                onClick={onBack}
                className="inline-flex min-h-[46px] items-center justify-center rounded-[14px] border border-[#E2DDD3] bg-white px-5 py-2.5 text-[15px] font-semibold text-[#475569] transition-colors hover:bg-[#F7F5F0]"
              >
                হোম স্ক্রিনে ফিরুন
              </button>
            </div>
          </div>
        ) : (
          <>
            {contacts.length > 1 && (
              <div className="relative mb-4 sm:mb-5">
                <Search
                  className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#94A3B8]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={localQuery}
                  onChange={(e) => setLocalQuery(e.target.value)}
                  placeholder={`${category.title} তালিকায় নাম, সমস্যা, এলাকা বা নম্বর খুঁজুন...`}
                  aria-label={`${category.title} তালিকায় খুঁজুন`}
                  className="min-h-[50px] w-full rounded-[16px] border border-[#E8E4DC] bg-white py-2.5 pr-11 pl-12 text-[15px] text-[#1E293B] placeholder:text-[#94A3B8] shadow-[0_3px_12px_rgba(27,42,65,0.04)] transition-colors focus:border-[#1B2A41]/40 focus:outline-none focus:ring-2 focus:ring-[#1B2A41]/10"
                />
                {localQuery && (
                  <button
                    type="button"
                    onClick={() => setLocalQuery('')}
                    aria-label="অনুসন্ধান মুছুন"
                    className="absolute top-1/2 right-1.5 flex min-h-[42px] min-w-[42px] -translate-y-1/2 items-center justify-center rounded-xl text-[#94A3B8] hover:bg-[#F7F5F0] hover:text-[#475569]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
            )}

            {filteredContacts.length > 0 ? (
              <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2 lg:gap-4">
                {filteredContacts.map((contact) => (
                  <ContactCard
                    key={contact.id}
                    contact={contact}
                    isCopied={copiedId === contact.id}
                    onCopy={onCopy}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-[16px] border border-[#E8E4DC] bg-white p-8 text-center">
                <p className="text-[17px] font-bold text-[#1E293B]">
                  কোনো যোগাযোগ খুঁজে পাওয়া যায়নি
                </p>
                <p className="mt-1.5 text-[14.5px] text-[#64748B]">
                  “{localQuery}” দিয়ে এই বিভাগে কোনো তথ্য পাওয়া যায়নি। অন্য শব্দ
                  লিখে চেষ্টা করুন।
                </p>
                <button
                  type="button"
                  onClick={() => setLocalQuery('')}
                  className="mt-4 inline-flex min-h-[46px] items-center justify-center rounded-[14px] bg-[#1B2A41] px-5 py-2 text-[15px] font-semibold text-white transition-colors hover:bg-[#243652]"
                >
                  সব নম্বর দেখুন
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
