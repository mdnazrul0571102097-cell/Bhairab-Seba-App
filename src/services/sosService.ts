import {Capacitor, registerPlugin} from '@capacitor/core';
import {Preferences} from '@capacitor/preferences';

export type PermissionStateValue =
  | 'granted'
  | 'denied'
  | 'prompt'
  | 'prompt-with-rationale';

export interface SosBridgePlugin {
  requestSosPermissions(): Promise<{
    location: boolean;
    sms: boolean;
  }>;
  checkSosPermissions(): Promise<{
    location: boolean;
    sms: boolean;
  }>;
  requestPermissions(): Promise<{
    location?: PermissionStateValue;
    sms?: PermissionStateValue;
  }>;
  checkPermissions(): Promise<{
    location?: PermissionStateValue;
    sms?: PermissionStateValue;
  }>;
  getCurrentLocation(): Promise<{
    enabled: boolean;
    hasPermission?: boolean;
    lat?: number;
    lng?: number;
  }>;
  sendSosSms(options: {
    numbers: string[];
    message: string;
  }): Promise<{
    sent: number;
    failed: number;
    errorCode?: number;
  }>;
  openSmsFallback(options: {
    numbers: string[];
    message: string;
  }): Promise<{
    opened: boolean;
  }>;
  openAppSettings(): Promise<void>;
}

export const SosBridge = registerPlugin<SosBridgePlugin>('SosBridge');

const SOS_STORAGE_KEY = 'bhairab_seba_sos_contacts_v1';
const SOS_WEB_PERM_KEY = 'bhairab_seba_sos_web_perms_v1';

const LOCALIZED_TO_ENGLISH_DIGITS: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
};

export function normalizeSosPhone(raw: string): string {
  const converted = raw.replace(
    /[০-৯٠-٩]/g,
    (ch) => LOCALIZED_TO_ENGLISH_DIGITS[ch] ?? ch,
  );
  const trimmed = converted.trim();
  const hasPlus = trimmed.startsWith('+');
  const digitsOnly = trimmed.replace(/\D/g, '');
  if (!digitsOnly) return '';
  return hasPlus ? `+${digitsOnly}` : digitsOnly;
}

export function isValidSosPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 6 && digits.length <= 15;
}

export type SosContactsTuple = [string, string, string];

function parseContactsPayload(raw: string | null): SosContactsTuple | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return [
        normalizeSosPhone(String(parsed[0] ?? '')),
        normalizeSosPhone(String(parsed[1] ?? '')),
        normalizeSosPhone(String(parsed[2] ?? '')),
      ];
    }
  } catch {
    return null;
  }
  return null;
}

export async function loadSosContacts(): Promise<SosContactsTuple> {
  // Prefer native Capacitor Preferences (survives APK updates cleanly)
  try {
    const {value} = await Preferences.get({key: SOS_STORAGE_KEY});
    const parsed = parseContactsPayload(value);
    if (parsed) {
      try {
        window.localStorage.setItem(SOS_STORAGE_KEY, JSON.stringify(parsed));
      } catch {
        // Ignore localStorage quota errors
      }
      return parsed;
    }
  } catch {
    // Fallback to localStorage
  }

  try {
    const lsRaw = window.localStorage.getItem(SOS_STORAGE_KEY);
    const parsed = parseContactsPayload(lsRaw);
    if (parsed) {
      try {
        await Preferences.set({
          key: SOS_STORAGE_KEY,
          value: JSON.stringify(parsed),
        });
      } catch {
        // Ignore Preferences sync errors
      }
      return parsed;
    }
  } catch {
    // Ignore storage access errors
  }

  return ['', '', ''];
}

export async function saveSosContacts(
  contacts: SosContactsTuple,
): Promise<SosContactsTuple> {
  const normalized: SosContactsTuple = [
    normalizeSosPhone(contacts[0]),
    normalizeSosPhone(contacts[1]),
    normalizeSosPhone(contacts[2]),
  ];
  const serialized = JSON.stringify(normalized);

  try {
    await Preferences.set({key: SOS_STORAGE_KEY, value: serialized});
  } catch {
    // Continue to localStorage backup
  }

  try {
    window.localStorage.setItem(SOS_STORAGE_KEY, serialized);
  } catch {
    // Ignore localStorage write errors
  }

  return normalized;
}

export async function checkSosPermissions(): Promise<{
  location: boolean;
  sms: boolean;
}> {
  if (Capacitor.isNativePlatform()) {
    try {
      const res = await SosBridge.checkSosPermissions();
      return {
        location: Boolean(res.location),
        sms: Boolean(res.sms),
      };
    } catch {
      try {
        const fallback = await SosBridge.checkPermissions();
        return {
          location:
            String(fallback.location ?? '').toLowerCase() === 'granted',
          sms: String(fallback.sms ?? '').toLowerCase() === 'granted',
        };
      } catch {
        return {location: false, sms: false};
      }
    }
  }

  try {
    const raw = window.localStorage.getItem(SOS_WEB_PERM_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        location: Boolean(parsed.location),
        sms: Boolean(parsed.sms),
      };
    }
  } catch {
    // Ignore
  }
  return {location: false, sms: false};
}

export async function requestNativeSosPermissions(): Promise<{
  location: boolean;
  sms: boolean;
}> {
  if (Capacitor.isNativePlatform()) {
    try {
      const res = await SosBridge.requestSosPermissions();
      return {
        location: Boolean(res.location),
        sms: Boolean(res.sms),
      };
    } catch {
      const fallback = await SosBridge.requestPermissions();
      return {
        location: String(fallback.location ?? '').toLowerCase() === 'granted',
        sms: String(fallback.sms ?? '').toLowerCase() === 'granted',
      };
    }
  }

  // Web preview fallback: request browser geolocation if available
  let locationGranted = true;
  if ('geolocation' in navigator) {
    try {
      await new Promise<void>((resolve) => {
        navigator.geolocation.getCurrentPosition(
          () => {
            locationGranted = true;
            resolve();
          },
          () => {
            // Even if desktop browser blocks geo without HTTPS or GPS, let web simulation proceed if confirmed
            resolve();
          },
          {timeout: 3000},
        );
      });
    } catch {
      // Ignore
    }
  }

  const state = {location: locationGranted, sms: true};
  try {
    window.localStorage.setItem(SOS_WEB_PERM_KEY, JSON.stringify(state));
  } catch {
    // Ignore
  }
  return state;
}

export function setWebPermissionsGranted(granted: boolean): void {
  try {
    window.localStorage.setItem(
      SOS_WEB_PERM_KEY,
      JSON.stringify({location: granted, sms: granted}),
    );
  } catch {
    // Ignore
  }
}

export async function openDeviceAppSettings(): Promise<void> {
  if (Capacitor.isNativePlatform()) {
    try {
      await SosBridge.openAppSettings();
    } catch {
      // Ignore
    }
  }
}

async function resolveEmergencyLocation(): Promise<{
  lat: number;
  lng: number;
} | null> {
  if (Capacitor.isNativePlatform()) {
    try {
      const loc = await SosBridge.getCurrentLocation();
      if (
        loc.enabled &&
        typeof loc.lat === 'number' &&
        typeof loc.lng === 'number' &&
        Number.isFinite(loc.lat) &&
        Number.isFinite(loc.lng)
      ) {
        return {lat: loc.lat, lng: loc.lng};
      }
      return null;
    } catch {
      return null;
    }
  }

  if ('geolocation' in navigator) {
    try {
      const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 2500,
          maximumAge: 15000,
        });
      });
      return {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
      };
    } catch {
      return null;
    }
  }

  return null;
}

export interface SosTriggerResult {
  sentCount: number;
  failedCount: number;
  message: string;
  hasLocation: boolean;
  isNative: boolean;
  permissionMissing?: boolean;
  fallbackOpened?: boolean;
}

export async function triggerSosEmergency(
  contacts: SosContactsTuple,
): Promise<SosTriggerResult> {
  const validNumbers = contacts
    .map((n) => normalizeSosPhone(n))
    .filter((n) => isValidSosPhone(n));

  if (validNumbers.length === 0) {
    return {
      sentCount: 0,
      failedCount: 0,
      message: '',
      hasLocation: false,
      isNative: Capacitor.isNativePlatform(),
    };
  }

  const coords = await resolveEmergencyLocation();
  const message = coords
    ? `আমি বিপদে আছি। আমার লোকেশন: https://maps.google.com/?q=${coords.lat.toFixed(6)},${coords.lng.toFixed(6)}`
    : 'আমি বিপদে আছি';

  if (Capacitor.isNativePlatform()) {
    try {
      const res = await SosBridge.sendSosSms({
        numbers: validNumbers,
        message,
      });
      const sentCount = res.sent ?? 0;
      const failedCount = res.failed ?? 0;

      if (sentCount > 0) {
        return {
          sentCount,
          failedCount,
          message,
          hasLocation: Boolean(coords),
          isNative: true,
        };
      }

      // Direct SmsManager failed (e.g. Dual-SIM "Ask every time" or OEM SMS restriction): open prefilled SMS app fallback
      try {
        const fb = await SosBridge.openSmsFallback({
          numbers: validNumbers,
          message,
        });
        return {
          sentCount: 0,
          failedCount: validNumbers.length,
          message,
          hasLocation: Boolean(coords),
          isNative: true,
          fallbackOpened: Boolean(fb.opened),
        };
      } catch {
        return {
          sentCount: 0,
          failedCount: validNumbers.length,
          message,
          hasLocation: Boolean(coords),
          isNative: true,
        };
      }
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : String(err);
      if (errMsg.includes('SMS_PERMISSION_DENIED')) {
        return {
          sentCount: 0,
          failedCount: validNumbers.length,
          message,
          hasLocation: Boolean(coords),
          isNative: true,
          permissionMissing: true,
        };
      }
      try {
        const fb = await SosBridge.openSmsFallback({
          numbers: validNumbers,
          message,
        });
        return {
          sentCount: 0,
          failedCount: validNumbers.length,
          message,
          hasLocation: Boolean(coords),
          isNative: true,
          fallbackOpened: Boolean(fb.opened),
        };
      } catch {
        return {
          sentCount: 0,
          failedCount: validNumbers.length,
          message,
          hasLocation: Boolean(coords),
          isNative: true,
        };
      }
    }
  }

  // Web preview mode: do not open WhatsApp/Imo; confirm locally
  return {
    sentCount: validNumbers.length,
    failedCount: 0,
    message,
    hasLocation: Boolean(coords),
    isNative: false,
  };
}
