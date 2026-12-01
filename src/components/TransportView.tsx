import {AlertTriangle, Bus, Info, TrainFront} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  matchesContactQuery,
  normalizeForSearch,
  toBengaliCount,
  type ContactEntry,
} from '../data/bhairabContacts';
import {
  BUS_INFO_TEXT,
  BUS_ROUTE_SECTIONS,
  RENT_A_CAR_WARNING_TEXT,
  TRAIN_ROUTE_SECTIONS,
  TRAIN_WARNING_TEXT,
} from '../data/transportData';
import {ContactCard} from './ContactCard';

type TransportSubTab = 'train' | 'bus' | 'car';

const TRANSPORT_SUB_TABS: {id: TransportSubTab; label: string}[] = [
  {id: 'train', label: '🚆 রেল'},
  {id: 'bus', label: '🚌 বাস'},
  {id: 'car', label: '🚗 প্রাইভেট কার'},
];

interface TransportViewProps {
  carContacts: ContactEntry[];
  localQuery: string;
  onClearQuery: () => void;
  copiedId: string | null;
  onCopy: (phone: string, copyKey: string) => void;
}

export function TransportView({
  carContacts,
  localQuery,
  onClearQuery,
  copiedId,
  onCopy,
}: TransportViewProps) {
  const [activeTab, setActiveTab] = useState<TransportSubTab>('train');

  const trimmedQuery = localQuery.trim();
  const isSearching = trimmedQuery.length > 0;
  const normalizedQuery = useMemo(
    () => normalizeForSearch(trimmedQuery),
    [trimmedQuery],
  );

  const filteredTrainSections = useMemo(() => {
    if (!isSearching) return TRAIN_ROUTE_SECTIONS;
    return TRAIN_ROUTE_SECTIONS.map((section) => {
      const sectionMatches = normalizeForSearch(section.title).includes(
        normalizedQuery,
      );
      if (sectionMatches) return section;
      const matchingTrains = section.trains.filter((t) =>
        normalizeForSearch(
          `${t.name} ${t.departure} ${t.departureNote ?? ''} ${t.arrival} ${t.offDay ?? ''}`,
        ).includes(normalizedQuery),
      );
      return {...section, trains: matchingTrains};
    }).filter((section) => section.trains.length > 0);
  }, [isSearching, normalizedQuery]);

  const filteredBusSections = useMemo(() => {
    if (!isSearching) return BUS_ROUTE_SECTIONS;
    return BUS_ROUTE_SECTIONS.map((section) => {
      const sectionMatches = normalizeForSearch(section.title).includes(
        normalizedQuery,
      );
      if (sectionMatches) return section;
      const matchingBuses = section.buses.filter((b) =>
        normalizeForSearch(`${b.name} ${b.destination ?? ''}`).includes(
          normalizedQuery,
        ),
      );
      return {...section, buses: matchingBuses};
    }).filter((section) => section.buses.length > 0);
  }, [isSearching, normalizedQuery]);

  const filteredCars = useMemo(() => {
    if (!isSearching) return carContacts;
    return carContacts.filter((c) => matchesContactQuery(c, trimmedQuery));
  }, [carContacts, isSearching, trimmedQuery]);

  const showTrainSection = isSearching
    ? filteredTrainSections.length > 0
    : activeTab === 'train';
  const showBusSection = isSearching
    ? filteredBusSections.length > 0
    : activeTab === 'bus';
  const showCarSection = isSearching
    ? filteredCars.length > 0
    : activeTab === 'car';

  const noSearchResults =
    isSearching && !showTrainSection && !showBusSection && !showCarSection;

  return (
    <div>
      {/* 3 Horizontal Sub-Section Buttons below Search Bar */}
      <div
        role="tablist"
        aria-label="যাতায়াত মাধ্যমসমূহ"
        className="mb-3 sm:mb-3.5 grid grid-cols-3 gap-2"
      >
        {TRANSPORT_SUB_TABS.map((tab) => {
          const isActive = !isSearching && activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveTab(tab.id);
                if (isSearching) onClearQuery();
              }}
              className={`flex h-[40px] sm:h-[44px] items-center justify-center rounded-[12px] px-1.5 text-[12px] sm:text-[14px] font-bold whitespace-nowrap transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3154] ${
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

      {noSearchResults ? (
        <div className="rounded-[17px] border border-white bg-white p-7 text-center shadow-[0_10px_22px_-4px_rgba(15,23,42,0.1)]">
          <p className="text-[16.5px] font-bold text-[#1E293B]">
            কোনো তথ্য খুঁজে পাওয়া যায়নি
          </p>
          <p className="mt-1.5 text-[14px] text-[#64748B]">
            “{trimmedQuery}” দিয়ে কোনো ট্রেন, বাস বা রেন্ট-এ-কার পাওয়া যায়নি।
          </p>
          <button
            type="button"
            onClick={onClearQuery}
            className="mt-4 inline-flex h-[42px] items-center justify-center rounded-[13px] bg-[#1C3154] px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#243D66]"
          >
            সব তথ্য দেখুন
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {/* 1. RAIL / TRAIN SCHEDULE */}
          {showTrainSection && (
            <section aria-label="রেল ও ট্রেনের সময়সূচি" className="space-y-3.5">
              {!isSearching && (
                <div
                  role="note"
                  className="flex items-start gap-2.5 rounded-[14px] border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-2.5 text-[#92400E] shadow-[0_6px_16px_-4px_rgba(217,119,6,0.14)]"
                >
                  <div className="mt-0.5 flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-lg bg-[#FEF3C7] text-[#D97706]">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="text-[13px] sm:text-[14px] font-semibold leading-[1.5]">
                    {TRAIN_WARNING_TEXT}
                  </p>
                </div>
              )}

              {filteredTrainSections.map((section) => {
                const isCoxsBazar = section.id === 'bhairab-to-coxsbazar';
                return (
                  <div
                    key={section.id}
                    className="overflow-hidden rounded-[17px] border border-white bg-white ring-1 ring-slate-900/[0.045] shadow-[0_10px_22px_-4px_rgba(15,23,42,0.12),0_4px_9px_-2px_rgba(15,23,42,0.06)]"
                  >
                    {/* Route Banner Header */}
                    <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#1E355C] to-[#264270] px-3.5 py-2.5 text-white">
                      <div className="flex min-w-0 items-center gap-2">
                        <TrainFront
                          className="h-4.5 w-4.5 shrink-0 text-[#EBC475]"
                          aria-hidden="true"
                        />
                        <h2 className="text-[14px] sm:text-[15.5px] font-bold leading-[1.35] text-white">
                          {section.title}
                        </h2>
                      </div>
                      <span className="shrink-0 rounded-md bg-white/15 px-2 py-0.5 text-[11.5px] font-semibold text-[#EBC475]">
                        {toBengaliCount(section.trains.length)}টি
                      </span>
                    </div>

                    {/* Unified Train List Table (1-line full train name, 4-column top header) */}
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left">
                        <thead>
                          <tr className="border-b border-slate-200/80 bg-[#F4F6FA] text-[12px] sm:text-[13px] font-bold text-[#334155]">
                            <th
                              scope="col"
                              className="whitespace-nowrap py-2 pr-3 pl-3.5"
                            >
                              ট্রেনের নাম
                            </th>
                            <th
                              scope="col"
                              className="whitespace-nowrap px-2.5 py-2"
                            >
                              ছাড়ার সময়
                            </th>
                            <th
                              scope="col"
                              className="whitespace-nowrap px-2.5 py-2"
                            >
                              পৌঁছাবে
                            </th>
                            <th
                              scope="col"
                              className="whitespace-nowrap py-2 pr-3.5 pl-2.5"
                            >
                              ছুটির দিন
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-[13px] sm:text-[14px]">
                          {section.trains.map((train, idx) => (
                            <tr
                              key={`${section.id}-${train.name}-${train.departure}`}
                              className="even:bg-[#FAFBFD]"
                            >
                              <td className="whitespace-nowrap py-2 pr-3 pl-3.5 font-bold text-[#111827]">
                                {isCoxsBazar
                                  ? train.name
                                  : `${toBengaliCount(idx + 1)}. ${train.name}`}
                              </td>
                              <td className="whitespace-nowrap px-2.5 py-2 font-semibold text-[#1E3A8A]">
                                <span>{train.departure}</span>
                                {train.departureNote && (
                                  <span className="block text-[11px] font-normal text-[#64748B]">
                                    ({train.departureNote})
                                  </span>
                                )}
                              </td>
                              <td className="whitespace-nowrap px-2.5 py-2 font-medium text-[#1E293B]">
                                {train.arrival}
                              </td>
                              <td className="whitespace-nowrap py-2 pr-3.5 pl-2.5">
                                {train.offDay ? (
                                  <span className="inline-block rounded-md bg-[#FEF2F2] px-2 py-0.5 text-[11.5px] sm:text-[12px] font-semibold text-[#B91C1C]">
                                    {train.offDay}
                                  </span>
                                ) : (
                                  <span className="text-[#94A3B8]">—</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}
            </section>
          )}

          {/* 2. BUS SERVICES */}
          {showBusSection && (
            <section aria-label="বাস চলাচলের তথ্য" className="space-y-3.5">
              {!isSearching && (
                <div
                  role="note"
                  className="flex items-start gap-2.5 rounded-[14px] border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-2.5 text-[#1E3A8A] shadow-[0_6px_16px_-4px_rgba(37,99,235,0.14)]"
                >
                  <div className="mt-0.5 flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#1D4ED8]">
                    <Info className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="text-[13px] sm:text-[14px] font-semibold leading-[1.5]">
                    {BUS_INFO_TEXT}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
                {filteredBusSections.map((section) => {
                  const hasDestinations = section.buses.some((b) =>
                    Boolean(b.destination),
                  );
                  return (
                    <div
                      key={section.id}
                      className="overflow-hidden rounded-[17px] border border-white bg-white ring-1 ring-slate-900/[0.045] shadow-[0_10px_22px_-4px_rgba(15,23,42,0.12),0_4px_9px_-2px_rgba(15,23,42,0.06)]"
                    >
                      <div className="flex items-center gap-2 bg-gradient-to-r from-[#1E355C] to-[#264270] px-3.5 py-2.5 text-white">
                        <Bus
                          className="h-4.5 w-4.5 shrink-0 text-[#EBC475]"
                          aria-hidden="true"
                        />
                        <h2 className="text-[14.5px] sm:text-[15.5px] font-bold leading-[1.35]">
                          {section.title}
                        </h2>
                      </div>

                      {hasDestinations ? (
                        <div>
                          <div className="grid grid-cols-12 gap-2 border-b border-slate-200/80 bg-[#F4F6FA] px-3.5 py-2 text-[12px] sm:text-[13px] font-bold text-[#334155]">
                            <span className="col-span-5">বাসের নাম</span>
                            <span className="col-span-7">কোথায় যায়</span>
                          </div>
                          <ul className="divide-y divide-slate-100">
                            {section.buses.map((bus) => (
                              <li
                                key={`${section.id}-${bus.name}`}
                                className="grid grid-cols-12 items-start gap-2 px-3.5 py-2.5 text-[13px] sm:text-[14px] even:bg-[#FAFBFD]"
                              >
                                <span className="col-span-5 font-bold leading-[1.4] text-[#111827]">
                                  {bus.name}
                                </span>
                                <span className="col-span-7 font-medium leading-[1.4] text-[#475569]">
                                  {bus.destination}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <ul className="divide-y divide-slate-100">
                          {section.buses.map((bus) => (
                            <li
                              key={`${section.id}-${bus.name}`}
                              className="px-3.5 py-2.5 text-[13.5px] sm:text-[14.5px] font-semibold leading-[1.45] text-[#111827] even:bg-[#FAFBFD]"
                            >
                              {bus.name}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 3. PRIVATE CAR / RENT-A-CAR */}
          {showCarSection && (
            <section
              aria-label="প্রাইভেট কার ও রেন্ট-এ-কার"
              className="space-y-3.5"
            >
              {!isSearching && (
                <div
                  role="note"
                  className="flex items-start gap-2.5 rounded-[14px] border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-2.5 text-[#92400E] shadow-[0_6px_16px_-4px_rgba(217,119,6,0.14)]"
                >
                  <div className="mt-0.5 flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-lg bg-[#FEF3C7] text-[#D97706]">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="text-[13px] sm:text-[14px] font-semibold leading-[1.5]">
                    {RENT_A_CAR_WARNING_TEXT}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-3.5">
                {filteredCars.map((contact) => (
                  <ContactCard
                    key={contact.id}
                    contact={contact}
                    copiedId={copiedId}
                    onCopy={onCopy}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
