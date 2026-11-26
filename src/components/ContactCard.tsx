import {Check, Copy, PhoneCall} from 'lucide-react';
import {
  sanitizePhoneForDial,
  type ContactEntry,
} from '../data/bhairabContacts';

interface ContactCardProps {
  contact: ContactEntry;
  categoryLabel?: string;
  isCopied: boolean;
  onCopy: (phone: string, id: string) => void;
}

export function ContactCard({
  contact,
  categoryLabel,
  isCopied,
  onCopy,
}: ContactCardProps) {
  const dialNumber = sanitizePhoneForDial(contact.phone);
  const hasPhone = dialNumber.length > 0;

  return (
    <article className="flex flex-col justify-between rounded-[16px] border border-[#E8E4DC] border-l-[3px] border-l-[#D94848] bg-white p-4 sm:p-5 shadow-[0_4px_14px_rgba(27,42,65,0.045)] transition-colors hover:border-[#D6CFC3] hover:border-l-[#D94848]">
      <div>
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

        {/* Purpose / Issue note ("কোন সমস্যায় কল করবেন") */}
        <div className="mt-3 rounded-xl border border-[#ECE8DF] bg-[#F7F5F0]/85 px-3.5 py-3">
          <p className="text-[13.5px] font-semibold leading-[1.45] text-[#1B2A41]">
            কোন সমস্যায় কল করবেন
          </p>
          <p className="mt-1 text-[15px] sm:text-[15.5px] font-normal leading-[1.65] text-[#475569]">
            {contact.purposeOrIssue}
          </p>
        </div>
      </div>

      {hasPhone && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0EDE6] pt-3.5">
          <div className="min-w-0">
            <span className="block text-[12.5px] font-medium leading-[1.4] text-[#64748B]">
              জরুরি নম্বর
            </span>
            <a
              href={`tel:${dialNumber}`}
              className="font-phone text-[19px] sm:text-[20px] font-semibold tracking-wide text-[#1B2A41] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A41]"
              aria-label={`${contact.name} নম্বরে কল করুন: ${contact.phone}`}
            >
              {contact.phone}
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => onCopy(contact.phone, contact.id)}
              className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[14px] border px-3.5 py-2 text-[14.5px] font-semibold transition-all active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A41] ${
                isCopied
                  ? 'border-[#4A9A6A]/35 bg-[#4A9A6A]/10 text-[#2E7249]'
                  : 'border-[#E2DDD3] bg-white text-[#475569] hover:bg-[#F7F5F0]'
              }`}
              aria-label={`${contact.phone} নম্বর কপি করুন`}
            >
              {isCopied ? (
                <>
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>কপি হয়েছে</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>কপি</span>
                </>
              )}
            </button>

            <a
              href={`tel:${dialNumber}`}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-[14px] bg-[#D94848] px-4 py-2 text-[15px] font-semibold text-white shadow-xs transition-all hover:bg-[#C43C3C] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94848]"
            >
              <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>কল করুন</span>
            </a>
          </div>
        </div>
      )}
    </article>
  );
}
