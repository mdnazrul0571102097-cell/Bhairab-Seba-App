import {Download, X} from 'lucide-react';
import {useState} from 'react';
import {usePWAInstall} from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-[#F7F5F0] ring-1 ring-[#C9A86A]/35 transition-colors hover:bg-white/20 active:scale-[0.98] whitespace-nowrap"
      >
        <Download className="h-4 w-4 shrink-0 text-[#C9A86A]" aria-hidden="true" />
        <span>ইনস্টল</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-[#F7F5F0] ring-1 ring-[#C9A86A]/35 transition-colors hover:bg-white/20 active:scale-[0.98] whitespace-nowrap"
        >
          <Download className="h-4 w-4 shrink-0 text-[#C9A86A]" aria-hidden="true" />
          <span>হোম স্ক্রিন</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#1B2A41]/55 p-4 backdrop-blur-xs sm:items-center"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-[20px] bg-white p-6 text-[#1E293B] shadow-xl">
              <div className="flex items-start justify-between gap-3">
                <h3
                  id="ios-install-title"
                  className="text-lg font-bold text-[#1E293B]"
                >
                  ফোনে ভৈরব সেবা যোগ করুন
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="বন্ধ করুন"
                  className="flex min-h-[44px] min-w-[44px] -mt-2 -mr-2 items-center justify-center rounded-xl text-[#64748B] hover:bg-[#F7F5F0]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ol className="mt-3 space-y-2 text-sm leading-relaxed text-[#475569]">
                <li>১. Safari ব্রাউজারের নিচে থাকা Share বাটনে ট্যাপ করুন।</li>
                <li>
                  ২. নিচে স্ক্রল করে <strong>Add to Home Screen</strong> নির্বাচন
                  করুন।
                </li>
                <li>৩. এরপর অফলাইনেও সরাসরি অ্যাপটি ব্যবহার করতে পারবেন।</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 flex min-h-[44px] w-full items-center justify-center rounded-[14px] bg-[#1B2A41] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#243652]"
              >
                বুঝেছি
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
