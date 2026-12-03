import {Check} from 'lucide-react';
import {useCallback, useEffect, useRef, useState} from 'react';

type SosButtonPhase = 'idle' | 'holding' | 'sent';

interface FloatingSosButtonProps {
  hasSavedContacts: boolean;
  onOpenSosPage: () => void;
  onTriggerSos: () => Promise<boolean>;
  onEarlyRelease: () => void;
}

const HOLD_DURATION_MS = 2000;
const SENT_RESET_MS = 5000;
const TAP_THRESHOLD_MS = 320;

export function FloatingSosButton({
  hasSavedContacts,
  onOpenSosPage,
  onTriggerSos,
  onEarlyRelease,
}: FloatingSosButtonProps) {
  const [phase, setPhase] = useState<SosButtonPhase>('idle');
  const [progress, setProgress] = useState(0);

  const rafRef = useRef<number | null>(null);
  const resetTimerRef = useRef<number | null>(null);
  const pressStartRef = useRef<number>(0);
  const holdingRef = useRef<boolean>(false);
  const completedHoldRef = useRef<boolean>(false);

  const stopAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopAnimation();
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, [stopAnimation]);

  const completeHold = useCallback(async () => {
    holdingRef.current = false;
    completedHoldRef.current = true;
    stopAnimation();

    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate([50, 35, 80]);
      } catch {
        // Ignore vibrate errors
      }
    }

    if (!hasSavedContacts) {
      setPhase('idle');
      setProgress(0);
      await onTriggerSos();
      return;
    }

    setProgress(1);
    setPhase('sent');

    const didSend = await onTriggerSos();
    if (!didSend) {
      setPhase('idle');
      setProgress(0);
      return;
    }

    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setPhase('idle');
      setProgress(0);
    }, SENT_RESET_MS);
  }, [hasSavedContacts, onTriggerSos, stopAnimation]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (phase === 'sent') return;

      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore pointer capture errors
      }

      stopAnimation();
      holdingRef.current = true;
      completedHoldRef.current = false;
      pressStartRef.current = performance.now();
      setPhase('holding');
      setProgress(0);

      const tick = (now: number) => {
        if (!holdingRef.current) return;
        const elapsed = now - pressStartRef.current;
        const pct = Math.min(1, elapsed / HOLD_DURATION_MS);
        setProgress(pct);

        if (pct >= 1) {
          void completeHold();
          return;
        }
        rafRef.current = window.requestAnimationFrame(tick);
      };

      rafRef.current = window.requestAnimationFrame(tick);
    },
    [completeHold, phase, stopAnimation],
  );

  const handleRelease = useCallback(
    (isCancel = false) => {
      if (!holdingRef.current) return;
      holdingRef.current = false;
      stopAnimation();

      if (completedHoldRef.current) {
        return;
      }

      const elapsed = performance.now() - pressStartRef.current;
      setPhase('idle');
      setProgress(0);

      if (isCancel) return;

      if (elapsed < TAP_THRESHOLD_MS) {
        onOpenSosPage();
      } else {
        onEarlyRelease();
      }
    },
    [onEarlyRelease, onOpenSosPage, stopAnimation],
  );

  // SVG circle inside the button (viewBox 56x56, radius 22 -> circumference ~138.23)
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);
  const spinDeg = progress * 360;

  const isHolding = phase === 'holding';
  const isSent = phase === 'sent';

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex flex-col items-center pb-[max(12px,env(safe-area-inset-bottom))]">
      <div className="pointer-events-none relative flex items-center justify-center">
        {isHolding && (
          <span
            aria-hidden="true"
            className="absolute -translate-y-5 h-[108px] w-[108px] animate-ping rounded-full bg-[#EF4444]/35"
          />
        )}

        <button
          type="button"
          onPointerDown={handlePointerDown}
          onPointerUp={() => handleRelease(false)}
          onPointerCancel={() => handleRelease(true)}
          onContextMenu={(e) => e.preventDefault()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              if (phase === 'idle') onOpenSosPage();
            }
          }}
          aria-label="SOS জরুরি বাটন — সেটআপ খুলতে ট্যাপ করুন, SMS পাঠাতে ২ সেকেন্ড চেপে ধরে রাখুন"
          className={`pointer-events-auto relative flex h-[54px] w-[54px] touch-none select-none items-center justify-center rounded-full border-[3px] border-white text-white transition-[transform,background-color,box-shadow] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3154] ${
            isSent
              ? '-translate-y-2.5 scale-[1.28] bg-gradient-to-br from-[#22C55E] to-[#16A34A] shadow-[0_12px_26px_-3px_rgba(22,163,74,0.6),0_3px_10px_rgba(0,0,0,0.18)]'
              : isHolding
                ? '-translate-y-5 scale-[1.62] bg-gradient-to-br from-[#EF4444] to-[#B91C1C] shadow-[0_18px_36px_-4px_rgba(220,38,38,0.72),0_4px_14px_rgba(0,0,0,0.25)]'
                : 'translate-y-0 scale-100 bg-gradient-to-br from-[#F04444] to-[#D62828] shadow-[0_8px_20px_-3px_rgba(214,40,40,0.55),0_2px_6px_rgba(0,0,0,0.16)] hover:brightness-105'
          }`}
        >
          {/* Inner Circular Progress / Rotating Arc */}
          {(isHolding || isSent) && (
            <svg
              viewBox="0 0 56 56"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {/* Faint inner ring track */}
              <circle
                cx="28"
                cy="28"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="3.6"
              />

              {/* Progress / Completed ring */}
              <circle
                cx="28"
                cy="28"
                r={radius}
                fill="none"
                stroke={isSent ? '#ECFDF5' : '#FFFFFF'}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={isSent ? 0 : dashOffset}
                transform="rotate(-90 28 28)"
              />

              {/* Rotating bright accent arc while holding */}
              {isHolding && (
                <circle
                  cx="28"
                  cy="28"
                  r={radius}
                  fill="none"
                  stroke="#FDE047"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={`16 ${circumference}`}
                  transform={`rotate(${spinDeg - 90} 28 28)`}
                />
              )}
            </svg>
          )}

          {isSent ? (
            <Check className="h-7 w-7 text-white" strokeWidth={3.2} aria-hidden="true" />
          ) : (
            <span className="font-phone relative z-10 text-[15px] font-extrabold tracking-[0.04em] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]">
              SOS
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
