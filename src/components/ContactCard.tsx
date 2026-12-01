import {
  Ambulance,
  Bus,
  Check,
  Copy,
  Droplets,
  Flame,
  Hospital,
  Landmark,
  Phone,
  PhoneCall,
  Shield,
  Zap,
} from 'lucide-react';
import {
  sanitizePhoneForDial,
  toBengaliCount,
  type CategoryId,
  type ContactEntry,
} from '../data/bhairabContacts';
import {CATEGORY_THEME} from './CategoryIcon';

interface ContactCardProps {
  contact: ContactEntry;
  categoryLabel?: string;
  copiedId: string | null;
  onCopy: (phone: string, copyKey: string) => void;
}

interface NormalizedPhoneRow {
  label?: string;
  cleanPhone: string;
  note?: string;
}

function renderCategoryMiniIcon(categoryId: CategoryId) {
  const cls = 'h-4 w-4 text-white';
  switch (categoryId) {
    case 'police':
      return <Shield className={cls} strokeWidth={2.2} aria-hidden="true" />;
    case 'fire':
      return <Flame className={cls} strokeWidth={2.2} aria-hidden="true" />;
    case 'ambulance':
      return <Ambulance className={cls} strokeWidth={2.1} aria-hidden="true" />;
    case 'hospital':
      return <Hospital className={cls} strokeWidth={2.1} aria-hidden="true" />;
    case 'electricity':
      return <Zap className={cls} strokeWidth={2.2} aria-hidden="true" />;
    case 'municipality':
      return <Landmark className={cls} strokeWidth={2.1} aria-hidden="true" />;
    case 'transport':
      return <Bus className={cls} strokeWidth={2.1} aria-hidden="true" />;
    case 'blood':
      return <Droplets className={cls} strokeWidth={2.2} aria-hidden="true" />;
    case 'other':
      return <Phone className={cls} strokeWidth={2.2} aria-hidden="true" />;
  }
}

export function ContactCard({
  contact,
  categoryLabel,
  copiedId,
  onCopy,
}: ContactCardProps) {
  const phoneRows: NormalizedPhoneRow[] =
    contact.phones && contact.phones.length > 0
      ? contact.phones
          .map((item) => ({
            label: item.label?.trim(),
            cleanPhone: sanitizePhoneForDial(item.number),
            note: item.note?.trim(),
          }))
          .filter((item) => item.cleanPhone.length > 0)
      : [contact.phone, contact.secondaryPhone]
          .filter((p): p is string =>
            Boolean(p && sanitizePhoneForDial(p).length > 0),
          )
          .map((p) => ({
            cleanPhone: sanitizePhoneForDial(p),
          }));

  const hasMultiplePhones = phoneRows.length > 1;
  const issueNote = contact.purposeOrIssue?.trim() ?? '';
  const theme = CATEGORY_THEME[contact.category];

  return (
    <article className="flex flex-col justify-between rounded-[17px] border border-white bg-white px-3.5 py-3 sm:px-4 sm:py-3.5 ring-1 ring-slate-900/[0.045] shadow-[0_10px_22px_-4px_rgba(15,23,42,0.12),0_4px_9px_-2px_rgba(15,23,42,0.06)] transition-shadow hover:shadow-[0_14px_26px_-4px_rgba(15,23,42,0.16),0_5px_12px_-2px_rgba(15,23,42,0.08)]">
      <div>
        {/* Compact Header: Glossy Category Icon + 1-Line Bold Headline + 1-Line Compact Area */}
        <div className="flex items-center gap-2.5">
          <span
            className={`flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-[10px] ${theme.iconBgClass}`}
            aria-hidden="true"
          >
            {renderCategoryMiniIcon(contact.category)}
          </span>

          <div className="min-w-0 flex-1">
            <h3 className="text-[15.5px] sm:text-[17px] font-bold leading-[1.3] text-[#111827]">
              {contact.name}
            </h3>

            {(contact.area || categoryLabel) && (
              <p className="mt-0.5 truncate text-[12px] sm:text-[13px] font-medium leading-[1.35] text-[#64748B]">
                {contact.area && <span>এলাকা: {contact.area}</span>}
                {contact.area && categoryLabel && (
                  <span aria-hidden="true" className="mx-1.5 text-slate-300">
                    •
                  </span>
                )}
                {categoryLabel && <span>{categoryLabel}</span>}
              </p>
            )}
          </div>
        </div>

        {/* Compact 1-3 line description without cutting off text */}
        {issueNote && (
          <p className="mt-2 rounded-[10px] bg-[#F4F6FA] px-2.5 py-1.5 text-[12.5px] sm:text-[13.5px] font-normal leading-[1.45] text-[#475569]">
            {issueNote}
          </p>
        )}
      </div>

      {/* Compact Phone Rows — Copy & Call buttons ALWAYS right beside each number */}
      {phoneRows.length > 0 && (
        <div className="mt-2.5 divide-y divide-slate-100 border-t border-slate-100">
          {phoneRows.map(({label, cleanPhone, note}, index) => {
            const copyKey = `${contact.id}-${index}`;
            const isCopied = copiedId === copyKey;
            const numberLabel =
              label ||
              (hasMultiplePhones
                ? `নম্বর ${toBengaliCount(index + 1)}`
                : 'জরুরি নম্বর');

            return (
              <div key={copyKey} className="py-2 first:pt-2.5 last:pb-0">
                <div className="flex flex-nowrap items-center justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <span className="block truncate text-[11.5px] sm:text-[12.5px] font-semibold leading-[1.3] text-[#64748B]">
                      {numberLabel}
                    </span>
                    <a
                      href={`tel:${cleanPhone}`}
                      className="font-phone block whitespace-nowrap text-[15.5px] sm:text-[17.5px] font-bold leading-[1.3] text-[#1B2A41] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A41]"
                      aria-label={`${contact.name} ${numberLabel}-এ কল করুন: ${cleanPhone}`}
                    >
                      {cleanPhone}
                    </a>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onCopy(cleanPhone, copyKey)}
                      className={`inline-flex h-[34px] sm:h-[38px] shrink-0 items-center justify-center gap-1 rounded-[10px] border px-2.5 sm:px-3 text-[12px] sm:text-[13.5px] font-semibold transition-all active:scale-[0.97] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A41] ${
                        isCopied
                          ? 'border-[#4A9A6A]/35 bg-[#4A9A6A]/10 text-[#2E7249]'
                          : 'border-slate-200/90 bg-[#F8FAFC] text-[#475569] hover:bg-slate-100'
                      }`}
                      aria-label={`${cleanPhone} নম্বর কপি করুন`}
                    >
                      {isCopied ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>হয়েছে</span>
                        </>
                      ) : (
                        <>
                          <Copy
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>কপি</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`tel:${cleanPhone}`}
                      className="inline-flex h-[34px] sm:h-[38px] shrink-0 items-center justify-center gap-1 rounded-[10px] bg-gradient-to-r from-[#E24A4A] to-[#D13A3A] px-2.5 sm:px-3.5 text-[12.5px] sm:text-[13.5px] font-bold text-white shadow-[0_4px_10px_-2px_rgba(217,72,72,0.4)] transition-all hover:brightness-105 active:scale-[0.97] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94848]"
                    >
                      <PhoneCall
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>কল করুন</span>
                    </a>
                  </div>
                </div>

                {note && (
                  <p className="mt-1 line-clamp-2 text-[11.5px] sm:text-[12.5px] font-normal leading-[1.4] text-[#64748B]">
                    {note}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </article>
  );
}
