require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Category = require('./models/Category');
const Provider = require('./models/Provider');

const categories = [
  { name: 'Plumber',      slug: 'plumber',      description: 'Pipe fixing, water pump, bathroom repair', icon: '🔧' },
  { name: 'Electrician',  slug: 'electrician',  description: 'Wiring, fan installation, circuit repair',  icon: '⚡' },
  { name: 'Car Mechanic', slug: 'car-mechanic', description: 'Engine repair, oil change, car service',    icon: '🚗' },
  { name: 'Car Wash',     slug: 'car-wash',     description: 'Full car wash and interior cleaning',       icon: '🚙' },
  { name: 'AC Repair',    slug: 'ac-repair',    description: 'AC service, gas refill, installation',      icon: '❄️'  },
  { name: 'Cleaning',     slug: 'cleaning',     description: 'Home and office deep cleaning',             icon: '🧹' },
  { name: 'Tutor',        slug: 'tutor',        description: 'Private tutoring for all subjects',         icon: '📚' },
  { name: 'Photographer', slug: 'photographer', description: 'Wedding, event, product photography',       icon: '📷' },
  { name: 'Delivery',     slug: 'delivery',     description: 'Package and food delivery service',         icon: '📦' },
  { name: 'Home Repair',  slug: 'home-repair',  description: 'Furniture, painting, general repair',       icon: '🏠' },
];

const demoUsers = [
  {
    name:     'Admin User',
    email:    'admin@demo.com',
    password: 'admin123',
    role:     'admin',
    phone:    '01700000000',
  },
  {
    name:     'Provider Demo',
    email:    'provider@demo.com',
    password: 'provider123',
    role:     'provider',
    phone:    '01700000001',
  },
  {
    name:     'Customer Demo',
    email:    'customer@demo.com',
    password: 'customer123',
    role:     'customer',
    phone:    '01700000002',
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB\n');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      Provider.deleteMany({}),
    ]);
    console.log('🧹 Cleared existing data');

    // Seed categories
    const createdCategories = await Category.insertMany(categories);
    console.log(`📁 Seeded ${createdCategories.length} categories`);

    // Seed users
    const createdUsers = [];
    for (const userData of demoUsers) {
      const user = await User.create(userData); // triggers password hash
      createdUsers.push(user);
    }
    console.log(`👤 Seeded ${createdUsers.length} users`);

    // Create a demo provider profile for the provider user
    const providerUser = createdUsers.find((u) => u.role === 'provider');
    const plumberCategory = createdCategories.find((c) => c.slug === 'plumber');

    if (providerUser && plumberCategory) {
      const demoProvider = await Provider.create({
        userId: providerUser._id,
        businessName: 'Rahim Plumbing Services',
        category: plumberCategory._id,
        services: ['Pipe fixing', 'Bathroom repair', 'Water pump installation', 'Drain cleaning'],
        description:
          'Professional plumbing services with 10+ years of experience. Available 7 days a week.',
        location: {
          type: 'Point',
          coordinates: [90.4125, 23.8103], // Dhaka coordinates
          address: 'Uttara, Sector 7',
          city: 'Dhaka',
        },
        priceMin: 500,
        priceMax: 2000,
        isApproved: true,
        approvedAt: new Date(),
        approvedBy: createdUsers.find((u) => u.role === 'admin')._id,
      });
      console.log(`🔧 Created demo provider: ${demoProvider.businessName} (approved)`);
    }

    console.log('\n🌱 Seed complete!\n');
    console.log('Demo accounts:');
    demoUsers.forEach((u) => {
      console.log(`  [${u.role.padEnd(8)}] ${u.email.padEnd(25)} / ${u.password}`);
    });
    console.log('\nOpen http://localhost:3000 to get started.\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  }
};

seed();
