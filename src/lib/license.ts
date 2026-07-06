"use client";

const LICENSE_KEY = "pv_license";
const ACCESS_GRANTED = "pv_access_granted";

export interface LicenseState {
  key: string;
  activatedAt: string;
  email?: string;
}

/**
 * Save license after successful Gumroad purchase verification.
 * The license key is passed via URL param or entered manually.
 */
export function activateLicense(licenseKey: string, email?: string): boolean {
  if (!licenseKey || licenseKey.length < 8) return false;

  const state: LicenseState = {
    key: licenseKey,
    activatedAt: new Date().toISOString(),
    email,
  };

  try {
    localStorage.setItem(LICENSE_KEY, JSON.stringify(state));
    localStorage.setItem(ACCESS_GRANTED, "true");
    return true;
  } catch {
    return false;
  }
}

/** Check if user has an active license */
export function hasAccess(): boolean {
  try {
    const granted = localStorage.getItem(ACCESS_GRANTED);
    const stored = localStorage.getItem(LICENSE_KEY);
    if (!granted || !stored) return false;
    const parsed = JSON.parse(stored) as LicenseState;
    return !!parsed.key && parsed.key.length >= 8;
  } catch {
    return false;
  }
}

/** Get current license info */
export function getLicense(): LicenseState | null {
  try {
    const stored = localStorage.getItem(LICENSE_KEY);
    if (!stored) return null;
    return JSON.parse(stored) as LicenseState;
  } catch {
    return null;
  }
}

/** Deactivate license (for testing/logout) */
export function deactivateLicense(): void {
  try {
    localStorage.removeItem(LICENSE_KEY);
    localStorage.removeItem(ACCESS_GRANTED);
  } catch {
    // ignore
  }
}

/** Parse license key from URL search params (Gumroad redirect) */
export function getLicenseFromURL(): string | null {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  // Gumroad can pass sale_id, or we can configure a custom field
  return params.get("license") || params.get("key") || params.get("sale_id") || null;
}

/** Generate a download filename with date */
export function getDownloadFilename(prefix: string, ext: string): string {
  const date = new Date().toISOString().slice(0, 10);
  return `${prefix}_${date}.${ext}`;
}
