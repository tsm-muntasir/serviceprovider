const express = require('express');
const router = express.Router();
const {
  registerProvider,
  getProviders,
  getMyProfile,
  getProvider,
  updateMyProfile,
  approveProvider,
  getPendingProviders,
} = require('../controllers/providerController');
const { protect, authorize, optionalAuth } = require('../middleware/auth');

// NOTE: Route order matters in Express — specific paths must come BEFORE :id

// Public (attaches user if token present, affects isApproved filter)
router.get('/', optionalAuth, getProviders);

// Admin: list pending providers (must be before /:id)
router.get('/pending', protect, authorize('admin'), getPendingProviders);

// Provider: own profile
router.get('/me', protect, authorize('provider'), getMyProfile);
router.put('/me', protect, authorize('provider'), updateMyProfile);
router.post('/register', protect, authorize('provider'), registerProvider);

// Public: single provider by ID
router.get('/:id', getProvider);

// Admin: approve / reject
router.patch('/:id/approve', protect, authorize('admin'), approveProvider);

module.exports = router;
