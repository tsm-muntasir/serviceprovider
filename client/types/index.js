/**
 * @fileoverview
 * All application type definitions using JSDoc.
 * Written in plain JavaScript — no TypeScript.
 * Import these JSDocs into any file for editor autocomplete.
 *
 * @typedef {Object} User
 * @property {string}                       _id
 * @property {string}                       name
 * @property {string}                       email
 * @property {'customer'|'provider'|'admin'} role
 * @property {string}                       phone
 * @property {string}                       avatar
 * @property {string}                       createdAt
 */

/**
 * @typedef {Object} Category
 * @property {string}  _id
 * @property {string}  name
 * @property {string}  slug
 * @property {string}  description
 * @property {string}  icon
 * @property {boolean} isActive
 */

/**
 * @typedef {Object} ProviderLocation
 * @property {string}            type
 * @property {[number, number]}  coordinates   [longitude, latitude]
 * @property {string}            address
 * @property {string}            city
 */

/**
 * @typedef {Object} Provider
 * @property {string}           _id
 * @property {User}             userId
 * @property {string}           businessName
 * @property {Category}         category
 * @property {string[]}         services
 * @property {string}           description
 * @property {ProviderLocation} location
 * @property {number}           priceMin
 * @property {number}           priceMax
 * @property {string[]}         photos
 * @property {number}           rating
 * @property {number}           reviewCount
 * @property {boolean}          isApproved
 * @property {boolean}          isActive
 * @property {string}           nidDoc
 * @property {string}           createdAt
 */

/**
 * @typedef {Object} AuthResponse
 * @property {boolean} success
 * @property {string}  message
 * @property {string}  accessToken
 * @property {string}  refreshToken
 * @property {User}    user
 */

/**
 * @template T
 * @typedef {Object} ApiResponse
 * @property {boolean}  success
 * @property {string}   [message]
 * @property {T}        [data]
 */

/**
 * @typedef {Object} Booking
 * @property {string}   _id
 * @property {User}     customerId
 * @property {Provider} providerId
 * @property {string}   service
 * @property {string}   scheduledAt
 * @property {string}   address
 * @property {'pending'|'accepted'|'done'|'cancelled'} status
 * @property {number}   price
 * @property {string}   note
 * @property {string}   createdAt
 */

/**
 * @typedef {Object} Review
 * @property {string}  _id
 * @property {string}  bookingId
 * @property {User}    customerId
 * @property {string}  providerId
 * @property {number}  rating
 * @property {string}  comment
 * @property {string}  createdAt
 */

/**
 * @typedef {Object} Message
 * @property {User}    sender
 * @property {string}  content
 * @property {string}  sentAt
 * @property {boolean} isRead
 */

/**
 * @typedef {Object} Chat
 * @property {string}    _id
 * @property {User[]}    participants
 * @property {string}    bookingId
 * @property {Message[]} messages
 */

// ── Role constants (use instead of hardcoding strings) ────────────────────────
export const ROLES = /** @type {const} */ ({
  CUSTOMER: 'customer',
  PROVIDER: 'provider',
  ADMIN:    'admin',
});

// ── Booking status constants ───────────────────────────────────────────────────
export const BOOKING_STATUS = /** @type {const} */ ({
  PENDING:   'pending',
  ACCEPTED:  'accepted',
  DONE:      'done',
  CANCELLED: 'cancelled',
});

// ── Role → dashboard path map ─────────────────────────────────────────────────
export const ROLE_DASHBOARD = {
  customer: '/dashboard/customer',
  provider: '/dashboard/provider',
  admin:    '/dashboard/admin',
};

// ── localStorage keys (single source of truth) ───────────────────────────────
export const STORAGE_KEYS = {
  ACCESS_TOKEN:  'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  USER:          'sf_user',
};
