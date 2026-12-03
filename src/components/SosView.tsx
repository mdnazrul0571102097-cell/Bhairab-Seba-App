import {Capacitor} from '@capacitor/core';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  FileText,
  MapPin,
  MessageSquare,
  Pencil,
  Save,
  Settings,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {toBengaliCount} from '../data/bhairabContacts';
import {
  checkSosPermissions,
  isValidSosPhone,
  normalizeSosPhone,
  openDeviceAppSettings,
  requestNativeSosPermissions,
  saveSosContacts,
  setWebPermissionsGranted,
  type SosContactsTuple,
} from '../services/sosService';

interface SosViewProps {
  savedContacts: SosContactsTuple;
  onContactsUpdated: (next: SosContactsTuple) => void;
  onToast: (msg: string) => void;
  onBack: () => void;
  onOpenPrivacy: () => void;
}

export function SosView({
  savedContacts,
  onContactsUpdated,
  onToast,
  onBack,
  onOpenPrivacy,
}: SosViewProps) {
  const hasAnySaved = savedContacts.some((n) => isValidSosPhone(n));

  const [drafts, setDrafts] = useState<SosContactsTuple>(savedContacts);
  const [isEditing, setIsEditing] = useState<boolean>(!hasAnySaved);
  const [formError, setFormError] = useState<string | null>(null);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [permStatus, setPermStatus] = useState<{
    location: boolean;
    sms: boolean;
  }>({location: false, sms: false});
  const [isSaving, setIsSaving] = useState(false);

  // Web preview dual-permission confirmation modal state
  const [webPermModalOpen, setWebPermModalOpen] = useState(false);
  const [webLocationAllowed, setWebLocationAllowed] = useState(false);
  const [webSmsAllowed, setWebSmsAllowed] = useState(false);
  const [pendingSaveTuple, setPendingSaveTuple] =
    useState<SosContactsTuple | null>(null);

  useEffect(() => {
    setDrafts(savedContacts);
    if (!savedContacts.some((n) => isValidSosPhone(n))) {
      setIsEditing(true);
    }
  }, [savedContacts]);

  useEffect(() => {
    void checkSosPermissions().then(setPermStatus);
  }, []);

  const handleInputChange = (index: 0 | 1 | 2, rawValue: string) => {
    setFormError(null);
    setPermissionError(null);
    const cleaned = normalizeSosPhone(rawValue).slice(0, 15);
    setDrafts((prev) => {
      const next: SosContactsTuple = [...prev] as SosContactsTuple;
      next[index] = cleaned;
      return next;
    });
  };

  const finalizeSave = async (normalized: SosContactsTuple) => {
    const persisted = await saveSosContacts(normalized);
    onContactsUpdated(persisted);
    setIsEditing(false);
    setFormError(null);
    setPermissionError(null);
    onToast('অনুমতি সম্পন্ন! SOS নম্বরগুলো ফোনে সেভ হয়েছে');
  };

  const handleSaveSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setPermissionError(null);

    const normalized: SosContactsTuple = [
      normalizeSosPhone(drafts[0]),
      normalizeSosPhone(drafts[1]),
      normalizeSosPhone(drafts[2]),
    ];

    for (let i = 0; i < 3; i++) {
      const num = normalized[i];
      if (num.length > 0 && !isValidSosPhone(num)) {
        setFormError(
          `নম্বর ${toBengaliCount(i + 1)} সঠিক নয়। অনুগ্রহ করে সঠিক মোবাইল নম্বর লিখুন।`,
        );
        return;
      }
    }

    const validCount = normalized.filter((n) => isValidSosPhone(n)).length;
    if (validCount === 0) {
      setFormError('কমপক্ষে ১টি এবং সর্বোচ্চ ৩টি জরুরি নম্বর লিখুন।');
      return;
    }

    setIsSaving(true);
    try {
      if (Capacitor.isNativePlatform()) {
        const perms = await requestNativeSosPermissions();
        setPermStatus(perms);

        if (perms.location && perms.sms) {
          await finalizeSave(normalized);
        } else {
          const missing: string[] = [];
          if (!perms.location) missing.push('লোকেশন');
          if (!perms.sms) missing.push('SMS');
          setPermissionError(
            `${missing.join(' ও ')} অনুমতি (Allow) ছাড়া নম্বর সেভ করা যাবে না। অনুগ্রহ করে দুটি অনুমতিই Allow করুন।`,
          );
        }
      } else {
        // Web preview: show clean 2-permission Allow dialog
        const currentPerms = await checkSosPermissions();
        if (currentPerms.location && currentPerms.sms) {
          await finalizeSave(normalized);
        } else {
          setPendingSaveTuple(normalized);
          setWebLocationAllowed(currentPerms.location);
          setWebSmsAllowed(currentPerms.sms);
          setWebPermModalOpen(true);
        }
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmWebPermissions = async () => {
    if (!webLocationAllowed || !webSmsAllowed || !pendingSaveTuple) {
      return;
    }
    setIsSaving(true);
    try {
      await requestNativeSosPermissions();
      setWebPermissionsGranted(true);
      setPermStatus({location: true, sms: true});
      setWebPermModalOpen(false);
      await finalizeSave(pendingSaveTuple);
      setPendingSaveTuple(null);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteSingle = async (index: 0 | 1 | 2) => {
    const next: SosContactsTuple = [...savedContacts] as SosContactsTuple;
    next[index] = '';
    const persisted = await saveSosContacts(next);
    onContactsUpdated(persisted);
    setDrafts(persisted);
    onToast(`নম্বর ${toBengaliCount(index + 1)} মুছে ফেলা হয়েছে`);
  };

  const savedEntries = savedContacts
    .map((num, idx) => ({num, idx: idx as 0 | 1 | 2}))
    .filter((item) => isValidSosPhone(item.num));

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
              জরুরি SOS সেবা
            </h1>
            <p className="truncate text-[12.5px] sm:text-[13.5px] font-medium leading-[1.35] text-white/90">
              পরিবারের ৩টি নম্বরে তাৎক্ষণিক লোকেশন ও SMS • অফলাইন সেভ
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-3.5 px-3.5 py-3.5 pb-[110px] sm:px-6 sm:py-5 sm:pb-[120px]">
        {/* Top Instructional Box (Exact Requested Warning & Instructions) */}
        <section
          role="note"
          className="rounded-[17px] border border-[#FECACA] bg-gradient-to-br from-[#FFF5F5] to-[#FEF2F2] p-4 ring-1 ring-red-900/[0.04] shadow-[0_10px_22px_-4px_rgba(220,38,38,0.12)]"
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] bg-gradient-to-br from-[#EF4444] to-[#DC2626] text-white shadow-[0_4px_12px_-2px_rgba(220,38,38,0.45)]">
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-[15px] sm:text-[16px] font-bold leading-[1.35] text-[#991B1B]">
                SOS ব্যবহারের নিয়ম ও সতর্কতা
              </h2>
              <p className="mt-1 text-[13.5px] sm:text-[14.5px] font-medium leading-[1.6] text-[#7F1D1D]">
                “বিপদে পড়লে SOS বাটন ২ সেকেন্ড চেপে ধরে রাখলে আপনার পরিবারের ৩
                জনের কাছে লোকেশন সহ SMS যাবে”। এর জন্য সিম কার্ডে SMS-এর জন্য
                কিছু টাকা থাকতে হবে আর অবশ্যই ফোনের লোকেশন চালু থাকতে হবে।
              </p>
            </div>
          </div>
        </section>

        {/* Permission Status Pill */}
        {permStatus.location && permStatus.sms && (
          <div className="flex items-center gap-2 rounded-[13px] border border-[#BBF7D0] bg-[#F0FDF4] px-3.5 py-2 text-[13px] font-semibold text-[#166534] shadow-xs">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
            <span>লোকেশন ও SMS পাঠানোর অনুমতি চালু আছে</span>
          </div>
        )}

        {/* Saved Contacts Display (with Edit & Delete) OR 3-Number Form */}
        {!isEditing && hasAnySaved ? (
          <section className="rounded-[17px] border border-white bg-white p-4 sm:p-5 ring-1 ring-slate-900/[0.045] shadow-[0_10px_22px_-4px_rgba(15,23,42,0.12),0_4px_9px_-2px_rgba(15,23,42,0.06)]">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-[16.5px] sm:text-[18px] font-bold text-[#111827]">
                  সেভ করা জরুরি নম্বরসমূহ
                </h2>
                <p className="text-[12.5px] font-medium text-[#64748B]">
                  নিচের SOS বাটন ২ সেকেন্ড চেপে রাখলে এই নম্বরগুলোতে SMS যাবে
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDrafts(savedContacts);
                  setIsEditing(true);
                }}
                className="inline-flex h-[36px] shrink-0 items-center gap-1.5 rounded-[10px] bg-[#EEF2FF] px-3 text-[13px] font-bold text-[#1E3A8A] transition-colors hover:bg-[#E0E7FF]"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                <span>এডিট</span>
              </button>
            </div>

            <div className="mt-3.5 space-y-2.5">
              {savedEntries.map(({num, idx}) => (
                <div
                  key={`saved-sos-${idx}`}
                  className="flex items-center justify-between gap-2 rounded-[13px] border border-slate-100 bg-[#F8FAFC] px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <span className="block text-[11.5px] font-semibold text-[#64748B]">
                      জরুরি নম্বর {toBengaliCount(idx + 1)}
                    </span>
                    <span className="font-phone block text-[16.5px] font-bold text-[#1B2A41]">
                      {num}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setDrafts(savedContacts);
                        setIsEditing(true);
                      }}
                      aria-label={`নম্বর ${toBengaliCount(idx + 1)} এডিট করুন`}
                      className="inline-flex h-[34px] items-center gap-1 rounded-[9px] border border-slate-200 bg-white px-2.5 text-[12px] font-semibold text-[#334155] transition-colors hover:bg-slate-100"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>এডিট</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteSingle(idx)}
                      aria-label={`নম্বর ${toBengaliCount(idx + 1)} ডিলিট করুন`}
                      className="inline-flex h-[34px] items-center gap-1 rounded-[9px] border border-[#FECACA] bg-[#FEF2F2] px-2.5 text-[12px] font-semibold text-[#B91C1C] transition-colors hover:bg-[#FEE2E2]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>ডিলিট</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <form
            onSubmit={handleSaveSubmit}
            className="rounded-[17px] border border-white bg-white p-4 sm:p-5 ring-1 ring-slate-900/[0.045] shadow-[0_10px_22px_-4px_rgba(15,23,42,0.12),0_4px_9px_-2px_rgba(15,23,42,0.06)]"
          >
            <h2 className="text-[16.5px] sm:text-[18px] font-bold text-[#111827]">
              পরিবারের ৩টি জরুরি নম্বর লিখুন
            </h2>
            <p className="mt-0.5 text-[12.5px] sm:text-[13px] font-medium text-[#64748B]">
              নম্বরগুলো শুধু আপনার ফোনের ভেতরেই নিরাপদে সংরক্ষিত থাকবে।
            </p>

            <div className="mt-3.5 space-y-3">
              {([0, 1, 2] as const).map((idx) => (
                <div key={`sos-input-${idx}`}>
                  <label
                    htmlFor={`sos-phone-${idx}`}
                    className="mb-1 block text-[13px] font-bold text-[#334155]"
                  >
                    জরুরি নম্বর {toBengaliCount(idx + 1)}
                  </label>
                  <input
                    id={`sos-phone-${idx}`}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={drafts[idx]}
                    onChange={(e) => handleInputChange(idx, e.target.value)}
                    placeholder="যেমন: 01700000000"
                    className="font-phone h-[44px] w-full rounded-[12px] border border-slate-200 bg-[#F8FAFC] px-3.5 text-[15.5px] font-semibold text-[#111827] placeholder:font-sans placeholder:text-[13.5px] placeholder:font-normal placeholder:text-[#94A3B8] focus:border-[#1C3154] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1C3154]/15"
                  />
                </div>
              ))}
            </div>

            {formError && (
              <div
                role="alert"
                className="mt-3 flex items-start gap-2 rounded-[11px] border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-[13px] font-semibold text-[#B91C1C]"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{formError}</span>
              </div>
            )}

            {permissionError && (
              <div
                role="alert"
                className="mt-3 space-y-2 rounded-[12px] border border-[#FDE68A] bg-[#FFFBEB] p-3 text-[13px] font-semibold text-[#92400E]"
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
                  <span>{permissionError}</span>
                </div>
                {Capacitor.isNativePlatform() && (
                  <button
                    type="button"
                    onClick={() => void openDeviceAppSettings()}
                    className="inline-flex h-[34px] items-center gap-1.5 rounded-[9px] bg-[#D97706] px-3 text-[12.5px] font-bold text-white hover:bg-[#B45309]"
                  >
                    <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>অ্যাপ সেটিংস খুলুন</span>
                  </button>
                )}
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex h-[46px] flex-1 items-center justify-center gap-2 rounded-[13px] bg-gradient-to-r from-[#DC2626] to-[#B91C1C] px-5 text-[15px] font-bold text-white shadow-[0_6px_16px_-3px_rgba(220,38,38,0.42)] transition-all hover:brightness-105 active:scale-[0.98] disabled:opacity-60"
              >
                <Save className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                <span>{isSaving ? 'অনুমতি যাচাই হচ্ছে...' : 'সেভ করুন'}</span>
              </button>

              {hasAnySaved && (
                <button
                  type="button"
                  onClick={() => {
                    setDrafts(savedContacts);
                    setIsEditing(false);
                    setFormError(null);
                    setPermissionError(null);
                  }}
                  className="inline-flex h-[46px] items-center justify-center rounded-[13px] border border-slate-200 bg-white px-4 text-[14px] font-semibold text-[#475569] hover:bg-slate-50"
                >
                  বাতিল
                </button>
              )}
            </div>
          </form>
        )}

        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-[13px] font-semibold text-[#1D4ED8] shadow-xs transition-colors hover:bg-slate-50"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>প্রাইভেসি পলিসি (লোকেশন ও SMS নীতিমালা)</span>
          </button>
        </div>
      </main>

      {/* Dual-Permission Modal for Web Browser Testing */}
      {webPermModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sos-perm-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-[2px]"
        >
          <div className="w-full max-w-sm rounded-[20px] border border-white bg-white p-5 shadow-2xl">
            <h3
              id="sos-perm-title"
              className="text-[17.5px] font-bold text-[#111827]"
            >
              নম্বর সেভ করতে দুটি অনুমতি দিন
            </h3>
            <p className="mt-1 text-[13px] font-medium text-[#64748B]">
              দুটি অনুমতি Allow হলেই আপনার SOS নম্বরগুলো সেভ হবে:
            </p>

            <div className="mt-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2 rounded-[13px] border border-slate-200 bg-[#F8FAFC] p-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#1D4ED8]">
                    <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <span className="text-[13.5px] font-bold text-[#1E293B]">
                    লোকেশন এলাও
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setWebLocationAllowed(true)}
                  className={`h-[32px] rounded-lg px-3 text-[12.5px] font-bold transition-colors ${
                    webLocationAllowed
                      ? 'bg-[#16A34A] text-white'
                      : 'bg-[#1C3154] text-white hover:bg-[#243D66]'
                  }`}
                >
                  {webLocationAllowed ? '✓ Allowed' : 'Allow'}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-[13px] border border-slate-200 bg-[#F8FAFC] p-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-lg bg-[#FEE2E2] text-[#DC2626]">
                    <MessageSquare className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <span className="text-[13.5px] font-bold text-[#1E293B]">
                    SMS পাঠাতে অনুমতি দিন
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setWebSmsAllowed(true)}
                  className={`h-[32px] rounded-lg px-3 text-[12.5px] font-bold transition-colors ${
                    webSmsAllowed
                      ? 'bg-[#16A34A] text-white'
                      : 'bg-[#1C3154] text-white hover:bg-[#243D66]'
                  }`}
                >
                  {webSmsAllowed ? '✓ Allowed' : 'Allow'}
                </button>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setWebPermModalOpen(false);
                  setPendingSaveTuple(null);
                  setPermissionError(
                    'লোকেশন ও SMS দুটি অনুমতি Allow ছাড়া নম্বর সেভ করা যাবে না।',
                  );
                }}
                className="h-[42px] flex-1 rounded-[12px] border border-slate-200 bg-white text-[14px] font-semibold text-[#475569] hover:bg-slate-50"
              >
                বাতিল
              </button>
              <button
                type="button"
                disabled={!webLocationAllowed || !webSmsAllowed || isSaving}
                onClick={() => void handleConfirmWebPermissions()}
                className="h-[42px] flex-1 rounded-[12px] bg-[#16A34A] text-[14px] font-bold text-white shadow-sm transition-all hover:bg-[#15803D] disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                নিশ্চিত করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
