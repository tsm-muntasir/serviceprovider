import { STORAGE_KEYS } from '@/types/index';

// ─── Class name merger ────────────────────────────────────────────────────────
/**
 * Merges class names, filtering out falsy values.
 * Lightweight alternative to clsx for this project.
 * @param {...(string|undefined|null|false)} classes
 * @returns {string}
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

// ─── Error message extractor ──────────────────────────────────────────────────
/**
 * Pulls the most useful error message from an Axios error response.
 * @param {unknown} error
 * @returns {string}
 */
export function getErrorMessage(error) {
  return (
    error?.response?.data?.message ||
    error?.message ||
    'Something went wrong. Please try again.'
  );
}

// ─── localStorage helpers ─────────────────────────────────────────────────────
/**
 * Save auth data to localStorage after login / register.
 * @param {string} accessToken
 * @param {string} refreshToken
 * @param {Object} user
 */
export function saveAuthToStorage(accessToken, refreshToken, user) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN,  accessToken);
  localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
  localStorage.setItem(STORAGE_KEYS.USER,          JSON.stringify(user));
}

/**
 * Read stored auth data from localStorage (for Redux initial state).
 * @returns {{ accessToken: string|null, refreshToken: string|null, user: Object|null }}
 */
export function loadAuthFromStorage() {
  if (typeof window === 'undefined') {
    return { accessToken: null, refreshToken: null, user: null };
  }
  try {
    return {
      accessToken:  localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN),
      refreshToken: localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN),
      user:         JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || 'null'),
    };
  } catch {
    return { accessToken: null, refreshToken: null, user: null };
  }
}

/**
 * Remove all auth data from localStorage.
 */
export function clearAuthFromStorage() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);
}

// ─── Formatting ───────────────────────────────────────────────────────────────
/**
 * Format a number as BDT currency.
 * @param {number} amount
 * @returns {string}  e.g. "৳1,500"
 */
export function formatBDT(amount) {
  if (typeof amount !== 'number') return '৳0';
  return '৳' + new Intl.NumberFormat('en-BD').format(amount);
}

/**
 * Capitalize the first letter of a string.
 * @param {string} str
 * @returns {string}
 */
export function capitalize(str = '') {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Format an ISO date string into a readable date.
 * @param {string} iso
 * @returns {string}  e.g. "12 Jan 2025"
 */
export function formatDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-GB', {
    day:   '2-digit',
    month: 'short',
    year:  'numeric',
  });
}

/**
 * Truncate a string to maxLength, appending "…".
 * @param {string} str
 * @param {number} maxLength
 * @returns {string}
 */
export function truncate(str = '', maxLength = 80) {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength).trimEnd() + '…';
}

/**
 * Generate star rating display string.
 * @param {number} rating  0–5
 * @returns {string}  e.g. "★★★★☆"
 */
export function starRating(rating = 0) {
  const full  = Math.floor(rating);
  const empty = 5 - full;
  return '★'.repeat(full) + '☆'.repeat(empty);
}

/**
 * Return avatar initials from a full name.
 * @param {string} name
 * @returns {string}  e.g. "Rahim Uddin" → "RU"
 */
export function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}
