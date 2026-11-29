import {
  Ambulance,
  Bus,
  Check,
  Copy,
  Droplets,
  Flame,
  Landmark,
  PhoneCall,
  Shield,
  Zap,
} from 'lucide-react';
import {
  sanitizePhoneForDial,
  toBengaliCount,
  type ContactEntry,
} from '../data/bhairabContacts';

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
  const showServiceDescLabel =
    contact.category === 'hospital' ||
    contact.category === 'police' ||
    contact.category === 'fire' ||
    contact.category === 'ambulance' ||
    contact.category === 'electricity' ||
    contact.category === 'municipality' ||
    contact.category === 'transport' ||
    contact.category === 'blood' ||
    contact.category === 'other';

  const renderLeadingBadge = () => {
    if (contact.category === 'police') {
      return (
        <span
          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1B2A41]/10 text-[#1B2A41]"
          aria-hidden="true"
        >
          <Shield className="h-4 w-4" strokeWidth={2.2} />
        </span>
      );
    }
    if (contact.category === 'fire') {
      return (
        <span
          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#D94848]/12 text-[#D94848]"
          aria-hidden="true"
        >
          <Flame className="h-4 w-4" strokeWidth={2.2} />
        </span>
      );
    }
    if (contact.category === 'ambulance') {
      return (
        <span
          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#4A9A6A]/15 text-[#2E7249]"
          aria-hidden="true"
        >
          <Ambulance className="h-4 w-4" strokeWidth={2.2} />
        </span>
      );
    }
    if (contact.category === 'electricity') {
      return (
        <span
          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#D18A3A]/15 text-[#B46E1E]"
          aria-hidden="true"
        >
          <Zap className="h-4 w-4" strokeWidth={2.2} />
        </span>
      );
    }
    if (contact.category === 'municipality') {
      return (
        <span
          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#3B6FD4]/14 text-[#2E5AB8]"
          aria-hidden="true"
        >
          <Landmark className="h-4 w-4" strokeWidth={2.2} />
        </span>
      );
    }
    if (contact.category === 'transport') {
      return (
        <span
          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#2B8A7E]/14 text-[#227167]"
          aria-hidden="true"
        >
          <Bus className="h-4 w-4" strokeWidth={2.2} />
        </span>
      );
    }
    if (contact.category === 'blood') {
      return (
        <span
          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#C93B5B]/14 text-[#B22D4C]"
          aria-hidden="true"
        >
          <Droplets className="h-4 w-4" strokeWidth={2.2} />
        </span>
      );
    }
    if (contact.category === 'other') {
      return (
        <span
          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#7A6AC9]/14 text-[#5E4EB0]"
          aria-hidden="true"
        >
          <PhoneCall className="h-4 w-4" strokeWidth={2.2} />
        </span>
      );
    }
    return null;
  };

  const leadingBadge = renderLeadingBadge();

  return (
    <article className="flex flex-col justify-between rounded-[16px] border border-[#E8E4DC] border-l-[3px] border-l-[#D94848] bg-white p-4 sm:p-5 shadow-[0_4px_14px_rgba(27,42,65,0.045)] transition-colors hover:border-[#D6CFC3] hover:border-l-[#D94848]">
      <div>
        <div className="flex items-start gap-2.5">
          {leadingBadge}
          <div className="min-w-0 flex-1">
            <h3 className="text-[17.5px] sm:text-[18.5px] font-bold leading-[1.45] text-[#1E293B]">
              {contact.name}
            </h3>

            {(contact.area || categoryLabel) && (
              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13.5px] font-medium leading-[1.5] text-[#64748B]">
                {contact.area && <span>এলাকা: {contact.area}</span>}
                {contact.area && categoryLabel && (
                  <span aria-hidden="true" className="text-slate-300">
                    •
                  </span>
                )}
                {categoryLabel && <span>{categoryLabel}</span>}
              </div>
            )}
          </div>
        </div>

        {/* Purpose / Issue note when provided */}
        {issueNote && (
          <div className="mt-3 rounded-xl border border-[#ECE8DF] bg-[#F7F5F0]/85 px-3.5 py-3">
            <p className="text-[13.5px] font-semibold leading-[1.45] text-[#1B2A41]">
              {showServiceDescLabel
                ? 'সেবার বিবরণ'
                : 'কোন সমস্যায় কল করবেন'}
            </p>
            <p className="mt-1 text-[15px] sm:text-[15.5px] font-normal leading-[1.65] text-[#475569]">
              {issueNote}
            </p>
          </div>
        )}
      </div>

      {phoneRows.length > 0 && (
        <div className="mt-4 divide-y divide-[#F0EDE6] border-t border-[#F0EDE6]">
          {phoneRows.map(({label, cleanPhone, note}, index) => {
            const copyKey = `${contact.id}-${index}`;
            const isCopied = copiedId === copyKey;
            const numberLabel =
              label ||
              (hasMultiplePhones
                ? `নম্বর ${toBengaliCount(index + 1)}`
                : 'জরুরি নম্বর');

            return (
              <div
                key={copyKey}
                className="py-3 first:pt-3.5 last:pb-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span
                      className={`block leading-[1.45] ${
                        label
                          ? 'text-[13.5px] font-semibold text-[#334155]'
                          : 'text-[12.5px] font-medium text-[#64748B]'
                      }`}
                    >
                      {numberLabel}
                    </span>
                    <a
                      href={`tel:${cleanPhone}`}
                      className="font-phone text-[19px] sm:text-[20px] font-semibold tracking-wide text-[#1B2A41] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A41]"
                      aria-label={`${contact.name} ${numberLabel}-এ কল করুন: ${cleanPhone}`}
                    >
                      {cleanPhone}
                    </a>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onCopy(cleanPhone, copyKey)}
                      className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[14px] border px-3.5 py-2 text-[14.5px] font-semibold transition-all active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A41] ${
                        isCopied
                          ? 'border-[#4A9A6A]/35 bg-[#4A9A6A]/10 text-[#2E7249]'
                          : 'border-[#E2DDD3] bg-white text-[#475569] hover:bg-[#F7F5F0]'
                      }`}
                      aria-label={`${cleanPhone} নম্বর কপি করুন`}
                    >
                      {isCopied ? (
                        <>
                          <Check
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>কপি হয়েছে</span>
                        </>
                      ) : (
                        <>
                          <Copy
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>কপি</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`tel:${cleanPhone}`}
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-[14px] bg-[#D94848] px-4 py-2 text-[15px] font-semibold text-white shadow-xs transition-all hover:bg-[#C43C3C] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94848]"
                    >
                      <PhoneCall
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>কল করুন</span>
                    </a>
                  </div>
                </div>

                {note && (
                  <p className="mt-1.5 text-[13.5px] sm:text-[14px] font-normal leading-[1.55] text-[#475569]">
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
