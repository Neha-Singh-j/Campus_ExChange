/**
 * Demo data for development:  npm run seed        (add demo data)
 *                             npm run seed:reset  (remove demo data, then add it again)
 *
 * Seeds demo users, 12 listings (2 per section across all 6 categories),
 * and wanted posts (active + completed) across every supported university.
 * Demo accounts use "demo.<campus-domain>" so --reset removes only demo data.
 */
require('dotenv').config();
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const config = require('../config');
const { CAMPUSES } = require('../config/campuses');
const User = require('../models/User');
const Listing = require('../models/Listing');
const Offer = require('../models/Offer');
const Wishlist = require('../models/Wishlist');
const Wanted = require('../models/Wanted');

const PEOPLE = [
  { name: 'Aarav Sharma', slug: 'aarav', department: 'B.Tech CSE', year: '3rd Year' },
  { name: 'Diya Verma', slug: 'diya', department: 'B.Tech ECE', year: '2nd Year' },
  { name: 'Rohan Gupta', slug: 'rohan', department: 'BBA', year: '4th Year' },
  { name: 'Ananya Mishra', slug: 'ananya', department: 'B.Tech IT', year: '3rd Year' },
];

const IMG = {
  book: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
  notes: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80',
  chair: 'https://images.unsplash.com/photo-1580481077195-c2901a6134b2?auto=format&fit=crop&w=600&q=80',
  cooler: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=600&q=80',
  calc: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80',
  headphones: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
  hoodie: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80',
  bag: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
  lab: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80',
  arduino: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
  room: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
  studio: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=600&q=80',
};
const img = (key) => [{ url: IMG[key], publicId: `seed-${key}`, storage: 'external' }];

const listingsForCampus = (campus, users) => {
  const spots = campus.meetupSpots;
  const tagShort = campus.short.split(' ')[0];
  return [
    // 1. Textbooks & Courseware
    {
      by: 0,
      title: 'Engineering Mathematics - B.S. Grewal (44th Ed.)',
      category: 'Textbooks & Courseware',
      courseCode: 'BAS-203',
      price: 280,
      originalPrice: 750,
      condition: 'Good',
      conditionBadge: 'Clean pages, no highlights',
      meetupLocation: spots[0],
      images: img('book'),
      tags: ['Maths', 'Semester 3', tagShort],
      desc: `Used for B.Tech 2nd year at ${campus.short}. All chapters intact, zero ink marks.`,
    },
    {
      by: 1,
      title: 'Introduction to Algorithms (CLRS) + DAA Notes',
      category: 'Textbooks & Courseware',
      courseCode: 'BCS-301',
      price: 490,
      originalPrice: 1250,
      condition: 'Like New',
      conditionBadge: 'Includes solved PYQ booklet',
      meetupLocation: spots[0],
      images: img('notes'),
      tags: ['DSA', 'Algorithms', 'CSE'],
      desc: 'Complete CLRS 3rd Edition plus spiral-bound semester notes and previous year papers.',
    },
    // 2. Dorm & Furniture
    {
      by: 1,
      title: 'Ergonomic Mesh Hostel Study Chair',
      category: 'Dorm & Furniture',
      price: 950,
      originalPrice: 2600,
      condition: 'Good',
      conditionBadge: 'Height adjustable, lumbar support',
      meetupLocation: spots[4],
      images: img('chair'),
      tags: ['Hostel', 'Furniture', 'Chair'],
      desc: `Comfortable mesh desk chair for hostel study. Easy pickup from ${spots[4]}.`,
    },
    {
      by: 2,
      title: 'Symphony Personal Air Cooler (12L Tank)',
      category: 'Dorm & Furniture',
      price: 2900,
      originalPrice: 5990,
      condition: 'Like New',
      conditionBadge: 'Used one summer, quiet motor',
      meetupLocation: spots[4],
      images: img('cooler'),
      tags: ['Cooler', 'Hostel', 'Summer'],
      desc: 'Ideal for single/double hostel rooms. Clean honeycomb pads, works on inverter too.',
    },
    // 3. Electronics & Calculators
    {
      by: 0,
      title: 'Casio fx-991EX Classwiz Scientific Calculator',
      category: 'Electronics & Calculators',
      courseCode: 'ECE-101',
      price: 750,
      originalPrice: 1495,
      condition: 'Like New',
      conditionBadge: 'Original cover & fresh battery',
      meetupLocation: spots[2],
      images: img('calc'),
      tags: ['Calculator', 'Casio', 'Exams'],
      desc: `Approved for end-semester university exams at ${campus.short}.`,
    },
    {
      by: 3,
      title: 'Wireless ANC Over-Ear Study Headphones',
      category: 'Electronics & Calculators',
      price: 2400,
      originalPrice: 5499,
      condition: 'Good',
      conditionBadge: '30hr battery, USB-C cable included',
      meetupLocation: spots[1],
      images: img('headphones'),
      tags: ['Headphones', 'ANC', 'Study'],
      desc: 'Great noise isolation for library and hostel late-night study sessions.',
    },
    // 4. Campus Gear & Merch
    {
      by: 2,
      title: `${campus.short} Official Winter Hoodie (Size M)`,
      category: 'Campus Gear & Merch',
      price: 550,
      originalPrice: 1200,
      condition: 'Like New',
      conditionBadge: 'Worn twice, warm fleece',
      meetupLocation: spots[3],
      images: img('hoodie'),
      tags: ['Hoodie', 'Merch', tagShort],
      desc: `Official ${campus.name} fleece hoodie in great condition. No fading or pilling.`,
    },
    {
      by: 3,
      title: 'Wildcraft 40L Laptop Backpack (Water Resistant)',
      category: 'Campus Gear & Merch',
      price: 700,
      originalPrice: 1850,
      condition: 'Good',
      conditionBadge: 'Fits 15.6" laptop, smooth zips',
      meetupLocation: spots[3],
      images: img('bag'),
      tags: ['Backpack', 'Laptop Bag', 'Campus'],
      desc: 'Spacious daily campus backpack with padded laptop sleeve and bottle pockets.',
    },
    // 5. Lab Equipment
    {
      by: 1,
      title: 'Arduino Uno R3 IoT Starter Kit + Breadboard',
      category: 'Lab Equipment',
      courseCode: 'ECE-201',
      price: 950,
      originalPrice: 2100,
      condition: 'Like New',
      conditionBadge: 'All sensors & jumper wires intact',
      meetupLocation: spots[2],
      images: img('arduino'),
      tags: ['Arduino', 'IoT', 'Lab'],
      desc: 'Used for 3rd-semester mini-project. Includes Uno board, ultrasonic sensor, LEDs, and cables.',
    },
    {
      by: 0,
      title: 'Chemistry Lab Coat (Size M) + Safety Goggles',
      category: 'Lab Equipment',
      courseCode: 'BCH-102',
      price: 220,
      originalPrice: 550,
      condition: 'Good',
      conditionBadge: 'Freshly laundered cotton coat',
      meetupLocation: spots[0],
      images: img('lab'),
      tags: ['Lab Coat', 'Chemistry', '1st Year'],
      desc: 'Mandatory white cotton lab coat and clear splash goggles for 1st-year labs.',
    },
    // 6. Subleases & Housing
    {
      by: 2,
      title: `Furnished PG Room (Double Sharing) near ${campus.locality}`,
      category: 'Subleases & Housing',
      price: 5500,
      originalPrice: 7000,
      condition: 'Like New',
      conditionBadge: 'WiFi, meals & power backup included',
      meetupLocation: spots[1],
      images: img('room'),
      tags: ['PG', 'Housing', 'Walkable'],
      desc: `Looking for a student from ${campus.short} to take over my PG bed near ${campus.locality}.`,
    },
    {
      by: 3,
      title: `2-BHK Student Flat (1 Room Available) - ${campus.city}`,
      category: 'Subleases & Housing',
      price: 7200,
      originalPrice: 9000,
      condition: 'Good',
      conditionBadge: 'AC, fridge, RO & study table included',
      meetupLocation: spots[1],
      images: img('studio'),
      tags: ['Flat', 'Roommate', campus.city],
      desc: `Sharing flat with two final-year ${campus.short} students. Safe gated society near ${campus.locality}.`,
    },
  ].map((l) => ({ ...l, sellerId: users[l.by]._id, campusId: campus.id }));
};

const wantedForCampus = (campus, users) => {
  const spots = campus.meetupSpots;
  return [
    {
      user: users[0]._id,
      campusId: campus.id,
      title: 'ISO: Data Structures textbook (Cormen / Tanenbaum)',
      budget: '₹300 - ₹500',
      desc: `Need it for this semester at ${campus.short}. Can meet at ${spots[0]}.`,
      zone: spots[0],
      urgency: 'This Week',
      category: 'Textbooks & Notes',
      status: 'open',
    },
    {
      user: users[1]._id,
      campusId: campus.id,
      title: 'Looking for a hostel mattress (single bed)',
      budget: 'Up to ₹900',
      desc: 'Clean, no stains please. Can pick up near the hostel gate.',
      zone: spots[4],
      urgency: 'Flexible',
      category: 'Dorm & Living',
      status: 'open',
    },
    {
      user: users[2]._id,
      campusId: campus.id,
      title: 'Wanted: Casio fx-991EX / ES Plus Calculator',
      budget: '₹500 - ₹800',
      desc: 'Urgently needed before mid-semester exams.',
      zone: spots[2],
      urgency: 'Urgent',
      category: 'Electronics & Gear',
      status: 'open',
    },
    {
      user: users[0]._id,
      campusId: campus.id,
      title: 'ISO: Engineering Drawing Mini Drafter',
      budget: '₹250 - ₹400',
      desc: 'Needed for 1st-year engineering graphics lab.',
      zone: spots[1],
      urgency: 'This Week',
      category: 'Electronics & Gear',
      status: 'fulfilled',
    },
  ];
};

const demoEmailFor = (person, campus) =>
  campus.id === 'gla' ? `${person.slug}@demo.${campus.domain}` : `${person.slug}.${campus.id}@demo.${campus.domain}`;

const ensureDemoSeeded = async () => {
  const password = process.env.SEED_PASSWORD || 'Demo@12345';
  let passwordHash = null;
  const getHash = async () => {
    if (!passwordHash) passwordHash = await bcrypt.hash(password, 10);
    return passwordHash;
  };

  let seededCampuses = 0;
  for (const campus of CAMPUSES) {
    const presentCats = new Set(await Listing.distinct('category', { campusId: campus.id }));
    const existingWanted = await Wanted.countDocuments({ campusId: campus.id });
    if (presentCats.size >= 6 && existingWanted > 0) continue;

    const users = [];
    for (const p of PEOPLE) {
      const email = demoEmailFor(p, campus);
      let user = await User.findOne({ email });
      if (!user) {
        user = await User.create({
          name: p.name,
          email,
          passwordHash: await getHash(),
          campusId: campus.id,
          department: p.department,
          year: p.year,
          isVerified: true,
          verifiedAt: new Date(),
        });
      }
      users.push(user);
    }

    const missingListings = listingsForCampus(campus, users).filter((l) => !presentCats.has(l.category));
    if (missingListings.length > 0) {
      await Listing.insertMany(missingListings);
      seededCampuses += 1;
    }
    if (existingWanted === 0) {
      await Wanted.insertMany(wantedForCampus(campus, users));
    }
  }
  return { seededCampuses, totalCampuses: CAMPUSES.length, password };
};

const reset = async () => {
  const demoUsers = await User.find({ email: /@demo\./i }).select('_id');
  const ids = demoUsers.map((u) => u._id);
  await Offer.deleteMany({ $or: [{ buyer: { $in: ids } }, { seller: { $in: ids } }] });
  await Wishlist.deleteMany({ user: { $in: ids } });
  await Listing.deleteMany({ sellerId: { $in: ids } });
  await Wanted.deleteMany({ user: { $in: ids } });
  await User.deleteMany({ _id: { $in: ids } });
  console.log(`Removed demo data (${ids.length} demo users and their records).`);
};

if (require.main === module) {
  (async () => {
    if (config.isProd && !process.argv.includes('--force')) {
      console.error('Refusing to seed demo data in production (add --force if you really mean it).');
      process.exit(1);
    }
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/campus-exchange');

    if (process.argv.includes('--reset')) await reset();

    const { seededCampuses, totalCampuses, password } = await ensureDemoSeeded();
    console.log(`\nDemo data ready across ${totalCampuses} campuses (${seededCampuses} newly populated with 12 listings across all 6 categories).`);
    console.log('Sample login (password: %s): aarav@demo.gla.ac.in (or aarav.galgotias@demo.galgotiasuniversity.edu.in)', password);
    await mongoose.disconnect();
  })().catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  });
}

module.exports = { ensureDemoSeeded };
