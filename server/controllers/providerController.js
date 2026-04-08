const Provider = require('../models/Provider');

/**
 * @desc    Register as a service provider (one profile per user)
 * @route   POST /api/providers/register
 * @access  Private / Provider
 */
const registerProvider = async (req, res, next) => {
  try {
    const existing = await Provider.findOne({ userId: req.user._id });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'You already have a provider profile',
      });
    }

    const {
      businessName,
      category,
      services,
      description,
      address,
      city,
      priceMin,
      priceMax,
    } = req.body;

    const provider = await Provider.create({
      userId: req.user._id,
      businessName,
      category,
      services: services || [],
      description: description || '',
      location: {
        type: 'Point',
        coordinates: [0, 0],
        address: address || '',
        city: city || '',
      },
      priceMin: Number(priceMin) || 0,
      priceMax: Number(priceMax) || 0,
    });

    await provider.populate([
      { path: 'userId', select: 'name email phone avatar' },
      { path: 'category', select: 'name slug icon' },
    ]);

    res.status(201).json({
      success: true,
      message: 'Provider profile created. Waiting for admin approval.',
      provider,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all providers (public sees only approved; admin sees all)
 * @route   GET /api/providers
 * @access  Public (optionalAuth)
 */
const getProviders = async (req, res, next) => {
  try {
    const { category, city, isApproved, page = 1, limit = 12 } = req.query;

    const filter = { isActive: true };

    if (category) filter.category = category;
    if (city) filter['location.city'] = new RegExp(city, 'i');

    // Admin can filter by isApproved; everyone else only sees approved
    if (req.user && req.user.role === 'admin') {
      if (isApproved !== undefined) filter.isApproved = isApproved === 'true';
    } else {
      filter.isApproved = true;
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [providers, total] = await Promise.all([
      Provider.find(filter)
        .populate('userId', 'name email phone avatar')
        .populate('category', 'name slug icon')
        .sort({ rating: -1, createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Provider.countDocuments(filter),
    ]);

    res.json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      providers,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get the logged-in provider's own profile
 * @route   GET /api/providers/me
 * @access  Private / Provider
 */
const getMyProfile = async (req, res, next) => {
  try {
    const provider = await Provider.findOne({ userId: req.user._id })
      .populate('userId', 'name email phone avatar')
      .populate('category', 'name slug icon')
      .populate('approvedBy', 'name');

    if (!provider) {
      return res.status(404).json({ success: false, message: 'Provider profile not found' });
    }

    res.json({ success: true, provider });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single provider by ID
 * @route   GET /api/providers/:id
 * @access  Public
 */
const getProvider = async (req, res, next) => {
  try {
    const provider = await Provider.findById(req.params.id)
      .populate('userId', 'name email phone avatar')
      .populate('category', 'name slug icon');

    if (!provider) {
      return res.status(404).json({ success: false, message: 'Provider not found' });
    }

    res.json({ success: true, provider });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update logged-in provider's own profile
 * @route   PUT /api/providers/me
 * @access  Private / Provider
 */
const updateMyProfile = async (req, res, next) => {
  try {
    const {
      businessName,
      services,
      description,
      address,
      city,
      priceMin,
      priceMax,
    } = req.body;

    const updateData = {};
    if (businessName !== undefined) updateData.businessName = businessName;
    if (services !== undefined) updateData.services = services;
    if (description !== undefined) updateData.description = description;
    if (priceMin !== undefined) updateData.priceMin = Number(priceMin);
    if (priceMax !== undefined) updateData.priceMax = Number(priceMax);
    if (address !== undefined) updateData['location.address'] = address;
    if (city !== undefined) updateData['location.city'] = city;

    const provider = await Provider.findOneAndUpdate(
      { userId: req.user._id },
      updateData,
      { new: true, runValidators: true }
    )
      .populate('userId', 'name email phone avatar')
      .populate('category', 'name slug icon');

    if (!provider) {
      return res.status(404).json({ success: false, message: 'Provider profile not found' });
    }

    res.json({ success: true, provider });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Approve or reject a provider (admin only)
 * @route   PATCH /api/providers/:id/approve
 * @access  Private / Admin
 */
const approveProvider = async (req, res, next) => {
  try {
    const { isApproved } = req.body;

    if (typeof isApproved !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'isApproved must be a boolean',
      });
    }

    const updateData = { isApproved };
    if (isApproved) {
      updateData.approvedAt = new Date();
      updateData.approvedBy = req.user._id;
    } else {
      updateData.approvedAt = undefined;
      updateData.approvedBy = undefined;
    }

    const provider = await Provider.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    })
      .populate('userId', 'name email phone')
      .populate('category', 'name');

    if (!provider) {
      return res.status(404).json({ success: false, message: 'Provider not found' });
    }

    res.json({
      success: true,
      message: `Provider ${isApproved ? 'approved' : 'rejected'} successfully`,
      provider,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all pending (unapproved) providers
 * @route   GET /api/providers/pending
 * @access  Private / Admin
 */
const getPendingProviders = async (req, res, next) => {
  try {
    const providers = await Provider.find({ isApproved: false, isActive: true })
      .populate('userId', 'name email phone avatar')
      .populate('category', 'name slug icon')
      .sort({ createdAt: 1 }); // oldest first — fairness

    res.json({ success: true, count: providers.length, providers });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerProvider,
  getProviders,
  getMyProfile,
  getProvider,
  updateMyProfile,
  approveProvider,
  getPendingProviders,
};
