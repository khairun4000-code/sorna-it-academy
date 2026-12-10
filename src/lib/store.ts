import { EnrollmentOrder, PlatformState } from '../types';
import { INITIAL_STATE } from '../data/seedData';

const STORAGE_KEY = 'sia_platform_state_v2';

let phpBackendAvailable: boolean | null = null;

async function checkPhpBackend(): Promise<boolean> {
  if (phpBackendAvailable !== null) return phpBackendAvailable;
  try {
    const res = await fetch('./api.php?action=ping', { cache: 'no-store' });
    if (!res.ok) {
      phpBackendAvailable = false;
      return false;
    }
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      phpBackendAvailable = false;
      return false;
    }
    const json = await res.json();
    phpBackendAvailable = Boolean(json && json.ok && json.engine === 'php-json');
    return phpBackendAvailable;
  } catch {
    phpBackendAvailable = false;
    return false;
  }
}

export function loadLocalState(): PlatformState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<PlatformState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      settings: {
        ...INITIAL_STATE.settings,
        ...(parsed.settings || {}),
        stats: {
          ...INITIAL_STATE.settings.stats,
          ...(parsed.settings?.stats || {}),
        },
      },
    };
  } catch {
    return INITIAL_STATE;
  }
}

export async function hydratePlatformState(): Promise<PlatformState> {
  const local = loadLocalState();
  const hasPhp = await checkPhpBackend();
  if (hasPhp) {
    try {
      const res = await fetch('./api.php?action=get_state', { cache: 'no-store' });
      const data = await res.json();
      if (data && data.ok && !data.empty && data.state) {
        const merged: PlatformState = {
          ...INITIAL_STATE,
          ...data.state,
          adminPin: local.adminPin || INITIAL_STATE.adminPin,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        return merged;
      } else if (data && data.ok && data.empty) {
        await persistPlatformState(local);
      }
    } catch {
      // Fallback to local state cleanly
    }
  }
  return local;
}

export async function persistPlatformState(next: PlatformState): Promise<void> {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore quota errors
  }

  const hasPhp = await checkPhpBackend();
  if (hasPhp) {
    try {
      await fetch('./api.php?action=sync_state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state: next }),
      });
    } catch {
      // Ignore network hiccup
    }
  }

  // Optional Supabase REST sync if configured in Admin Settings
  const { supabaseUrl, supabaseAnonKey } = next.settings;
  if (supabaseUrl && supabaseAnonKey) {
    try {
      const cleanUrl = supabaseUrl.replace(/\/+$/, '');
      await fetch(`${cleanUrl}/rest/v1/sia_site_state`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${supabaseAnonKey}`,
          Prefer: 'resolution=merge-duplicates',
        },
        body: JSON.stringify({
          id: 'primary',
          payload: next,
          updated_at: new Date().toISOString(),
        }),
      });
    } catch {
      // Optional cloud mirror
    }
  }
}

/**
 * Sends admission data in the background to the Sorna IT Academy Google Sheet / Google Form Apps Script Webhook
 * without ever showing an unprofessional embedded iframe.
 */
export async function syncOrderToGoogleSheet(
  webhookUrl: string,
  order: EnrollmentOrder,
  courseTitles: string[]
): Promise<boolean> {
  const trimmed = (webhookUrl || '').trim();
  if (!trimmed) return false;

  const payload = {
    source: 'Sorna IT Academy (SIA) Official Website',
    orderCode: order.orderCode,
    studentSid: order.studentSid,
    fullName: order.fullName,
    batchNo: order.batchNo,
    phone: order.phone,
    whatsapp: order.whatsapp,
    email: order.email,
    address: order.address,
    facebookUrl: order.facebookUrl,
    courses: courseTitles.join(' | '),
    subtotalBDT: order.subtotal,
    couponCode: order.couponCode || 'NONE',
    discountBDT: order.discount,
    totalPaidBDT: order.total,
    paymentMethod: order.paymentMethod,
    senderNumber: order.senderNumber,
    trxId: order.trxId,
    submittedAt: order.createdAt,
  };

  try {
    await fetch(trimmed, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });
    return true;
  } catch {
    return false;
  }
}

export function formatBDT(amount: number, lang: 'bn' | 'en'): string {
  const formatted = amount.toLocaleString('en-IN');
  if (lang === 'en') return `৳${formatted}`;
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  const bnStr = formatted.replace(/\d/g, (d) => bnDigits[Number(d)]);
  return `৳${bnStr}`;
}

export function calculateGrade(scorePercent: number): { letter: string; gpa: string } {
  if (scorePercent >= 80) return { letter: 'A+', gpa: '5.00' };
  if (scorePercent >= 70) return { letter: 'A', gpa: '4.00' };
  if (scorePercent >= 60) return { letter: 'A-', gpa: '3.50' };
  if (scorePercent >= 50) return { letter: 'B', gpa: '3.00' };
  if (scorePercent >= 40) return { letter: 'C', gpa: '2.00' };
  return { letter: 'F', gpa: '0.00' };
}
