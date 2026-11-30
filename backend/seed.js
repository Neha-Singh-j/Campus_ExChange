/**
 * CampusZon mock-data seeder
 * Run from backend root:  node seed.js --reset
 *
 * Seeds: Users, Listings (6 categories x 5), Wanted posts, Hubs, Bundles
 * Main test login:  neha@gla.ac.in  /  Neha892354
 *
 * ASSUMPTIONS (adjust to your project):
 *  - User model at ./models/User with fields: name, email, passwordHash, campusId, course, year, isVerified
 *  - Passwords are hashed here with bcryptjs (insertMany skips pre-save hooks, so no double hashing)
 *  - Other models live at ./models/Listing, ./models/Wanted, ./models/Hub, ./models/Bundle
 *  - campusId for GLA Mathura is 'gla' (matches campuses.js)
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Listing = require('./models/Listing');
const Wanted = require('./models/Wanted');
const Hub = require('./models/Hub');
const Bundle = require('./models/Bundle');

const CAMPUS = 'gla';
const daysAgo = (d) => new Date(Date.now() - d * 24 * 60 * 60 * 1000);
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const img = (t) => [
  { url: `https://picsum.photos/seed/${slug(t)}/640/480`, publicId: `seed_${slug(t)}`, storage: 'external' },
];

/* ------------------------------------------------------------------ USERS */
const USER_SEED = [
  { name: 'Neha Singh', email: 'neha@gla.ac.in', password: 'Neha892354', course: 'B.Tech CSE', year: 4 },
  { name: 'Aarav Sharma', email: 'aarav.sharma_ec23@gla.ac.in', password: 'Aarav@12345', course: 'B.Tech ECE', year: 3 },
  { name: 'Priya Verma', email: 'priya.verma_cs24@gla.ac.in', password: 'Priya@12345', course: 'B.Tech CSE', year: 2 },
  { name: 'Rohan Gupta', email: 'rohan.gupta_me22@gla.ac.in', password: 'Rohan@12345', course: 'B.Tech ME', year: 4 },
  { name: 'Ananya Mishra', email: 'ananya.mishra_it23@gla.ac.in', password: 'Ananya@12345', course: 'B.Tech IT', year: 3 },
  { name: 'Vikram Yadav', email: 'vikram.yadav_ee22@gla.ac.in', password: 'Vikram@12345', course: 'B.Tech EE', year: 4 },
  { name: 'Sneha Agarwal', email: 'sneha.agarwal_cs24@gla.ac.in', password: 'Sneha@12345', course: 'B.Tech CSE', year: 2 },
  { name: 'Mohit Chaudhary', email: 'mohit.chaudhary_ce22@gla.ac.in', password: 'Mohit@12345', course: 'B.Tech Civil', year: 4 },
];

/* --------------------------------------------------------------- LISTINGS */
// s = seller index in USER_SEED. extra: { code, st: 'reserved'|'sold', by, agreed, d }
const L = (s, category, title, price, originalPrice, condition, conditionBadge, meetupLocation, tags, desc, extra = {}) => ({
  s, category, title, price, originalPrice, condition, conditionBadge, meetupLocation, tags, desc, ...extra,
});

const LISTING_SEED = [
  /* --- Textbooks & Courseware --- */
  L(0, 'Textbooks & Courseware', 'Introduction to Algorithms (CLRS) 3rd Edition', 650, 1250, 'Good', 'Light highlighting in ch. 1-10', 'GLA Central Library Entrance', ['dsa', 'algorithms', 'cs'], 'Standard CLRS, cover intact. Light pencil notes in first few chapters, easily erasable. Great for DAA and placement prep.', { code: 'CS-DAA', d: 3 }),
  L(1, 'Textbooks & Courseware', 'Operating System Concepts (Galvin) 10th Ed', 480, 899, 'Like New', 'Barely used, no markings', 'Engineering Block Lobby', ['os', 'galvin', 'sem5'], 'Bought for 5th sem OS and used only twice. No folds, no writing.', { code: 'CS-OS', d: 5 }),
  L(2, 'Textbooks & Courseware', 'Engineering Mathematics-III Handwritten Notes', 150, 0, 'Good', 'Neat handwriting, full syllabus', 'Hostel Block C Common Room', ['notes', 'maths', 'sem3'], 'Complete unit-wise handwritten notes with solved PYQs for Engineering Maths-III. Spiral bound.', { code: 'MATH-III', d: 2 }),
  L(3, 'Textbooks & Courseware', 'Let Us C by Yashavant Kanetkar (16th Ed)', 180, 399, 'Fair (Usable)', 'Cover worn, pages intact', 'Main Gate Canteen', ['c', 'programming', 'first-year'], 'Good for first-year C programming. Cover is worn but every page is intact.', { code: 'CS-101', d: 8 }),
  L(4, 'Textbooks & Courseware', 'Database System Concepts (Korth) 6th Ed', 420, 850, 'Good', 'Minor spine wear', 'GLA Central Library Entrance', ['dbms', 'korth', 'sem4'], 'Covers all DBMS syllabus topics. Includes my own SQL cheat-sheet tucked inside.', { code: 'CS-DBMS', d: 6, st: 'reserved', by: 0, agreed: 400 }),

  /* --- Dorm & Furniture --- */
  L(5, 'Dorm & Furniture', 'Symphony Diet 12T Personal Air Cooler', 3200, 5990, 'Good', 'Works perfectly, pump replaced', 'Hostel Block A Gate', ['cooler', 'summer', 'hostel'], 'Personal cooler, 12 litre tank. Moving out after final year, so need to sell before May.', { d: 4 }),
  L(6, 'Dorm & Furniture', 'Single Bed Mattress 4-inch (Coir + Foam)', 1400, 2800, 'Good', 'Washable cover included', 'Hostel Block B Reception', ['mattress', 'bed'], 'Standard hostel single size 72x36. Used for one year with a protective cover.', { d: 7 }),
  L(7, 'Dorm & Furniture', 'Foldable Study Table with Laptop Stand', 700, 1599, 'Like New', 'Hardly used', 'North Campus Hostel Gate', ['study-table', 'foldable'], 'Sturdy foldable table, adjustable height, handy for bed-side study sessions.', { d: 1 }),
  L(0, 'Dorm & Furniture', 'Wooden Book Rack (4 Shelves)', 550, 1200, 'Good', 'Small scratch on the side', 'Hostel Block C Ground Floor', ['bookshelf', 'storage'], 'Holds around 40 books comfortably. Easy to dismantle and carry.', { d: 9 }),
  L(3, 'Dorm & Furniture', 'Steel Storage Trunk with Lock', 900, 1800, 'Good', 'Lock and 2 keys included', 'North Campus Hostel Gate', ['trunk', 'storage', 'moveout'], 'Big steel trunk, fits a full semester of clothes and bedding. Dependable lock.', { d: 11, st: 'sold', by: 5, agreed: 850 }),

  /* --- Electronics & Calculators --- */
  L(1, 'Electronics & Calculators', 'Casio fx-991EX Classwiz Scientific Calculator', 850, 1495, 'Like New', 'Original box and cover', 'Engineering Block Lobby', ['calculator', 'casio', 'exams'], 'Allowed in most university exams. Works perfectly with fresh battery.', { d: 2 }),
  L(6, 'Electronics & Calculators', 'Dell 19-inch LED Monitor (E1916H)', 2800, 5500, 'Good', 'No dead pixels', 'Hostel Block B Reception', ['monitor', 'dell', 'setup'], 'Perfect second screen for coding. VGA/DisplayPort cables included.', { d: 6 }),
  L(0, 'Electronics & Calculators', 'Mi 20000mAh Power Bank (18W Fast Charge)', 950, 1999, 'Good', 'Holds a full charge for 4 days', 'Main Gate Canteen', ['power-bank', 'mi'], 'Reliable power bank for long hackathon nights. Cable included.', { d: 5 }),
  L(5, 'Electronics & Calculators', 'Logitech M221 Silent Wireless Mouse', 380, 799, 'Like New', 'Silent clicks, USB receiver included', 'Library Cafe', ['mouse', 'logitech'], 'Barely used, battery lasts months.', { d: 12 }),
  L(2, 'Electronics & Calculators', 'Realme Buds Wireless 2 Neo', 750, 1799, 'Good', 'Battery 6+ hrs', 'Food Court Seating Area', ['earphones', 'neckband'], 'Neckband earphones with good bass. Comes with the original charging cable.', { d: 3, st: 'reserved', by: 1, agreed: 700 }),

  /* --- Campus Gear & Merch --- */
  L(4, 'Campus Gear & Merch', 'GLA University Hoodie (Size M, Black)', 600, 1100, 'Like New', 'Worn twice', 'Main Gate Security Cabin', ['hoodie', 'merch', 'winter'], 'Warm fleece hoodie with the GLA logo, size M, no fading.', { d: 4 }),
  L(7, 'Campus Gear & Merch', 'Hero Sprint 26T Cycle (6 Gears)', 2600, 5200, 'Good', 'Recently serviced', 'North Campus Parking', ['cycle', 'commute'], 'Handy for moving between hostel and academic blocks. New tyres fitted last month.', { d: 7 }),
  L(0, 'Campus Gear & Merch', 'Wildcraft 40L Laptop Backpack', 800, 1850, 'Good', 'Zips smooth, no tears', 'Library Cafe', ['bag', 'wildcraft'], 'Spacious backpack with a padded laptop compartment, up to 15.6 inches.', { d: 10 }),
  L(3, 'Campus Gear & Merch', 'Yonex Badminton Racket Set (2 Rackets + Shuttles)', 700, 1500, 'Good', 'Strings recently changed', 'Sports Complex Entrance', ['badminton', 'sports'], 'Two rackets, a cover and 6 shuttles. Ideal for evening games.', { d: 5 }),
  L(5, 'Campus Gear & Merch', 'Tech Fest Volunteer T-Shirt Bundle (3 pcs, L)', 250, 600, 'Like New', 'Washed once', 'Student Activity Centre', ['tshirt', 'fest'], 'Three round-neck T-shirts in size L, collectible if you are into campus events.', { d: 15 }),

  /* --- Lab Equipment --- */
  L(1, 'Lab Equipment', 'Arduino Uno R3 Starter Kit (with Sensors)', 1100, 2200, 'Like New', 'All components present', 'Electronics Lab Block', ['arduino', 'iot', 'electronics'], 'Includes Uno board, breadboard, jumper wires, LEDs, ultrasonic and DHT11 sensors. Used for one project.', { d: 3 }),
  L(5, 'Lab Equipment', 'Mastech Digital Multimeter (MS8233)', 650, 1350, 'Good', 'Fresh probes', 'Electronics Lab Block', ['multimeter', 'ee'], 'Measures voltage, current and resistance. Calibrated and in working condition.', { d: 8 }),
  L(3, 'Lab Equipment', 'Engineering Drawing Kit (Mini Drafter + Set Squares)', 450, 950, 'Good', 'Full set, no missing parts', 'Workshop Block', ['drafter', 'ed', 'first-year'], 'Mini drafter, set squares, compass and scale. Perfect for first-year ED.', { d: 6 }),
  L(4, 'Lab Equipment', 'White Lab Coat (Unisex, Size M)', 200, 450, 'Good', 'Washed and ironed', 'Chemistry Lab Entrance', ['lab-coat', 'apron'], 'Clean cotton lab coat with GLA name patch space.', { d: 9 }),
  L(7, 'Lab Equipment', 'Soldering Iron Kit (25W) with Stand & Solder Wire', 380, 750, 'Like New', 'Used twice', 'Electronics Lab Block', ['soldering', 'electronics'], 'Includes iron, stand, flux and 2 solder reels.', { d: 4 }),

  /* --- Subleases & Housing --- */
  L(5, 'Subleases & Housing', 'Double-Sharing PG Room near Main Gate (Chaumuhan)', 4500, 0, 'Good', 'Fully furnished, WiFi & meals', 'Near GLA Main Gate, NH-19', ['pg', 'double-sharing', 'sublease'], 'Taking over my bed from December. Includes WiFi, power backup and daily meals. Owner is ok with a handover.', { d: 2 }),
  L(3, 'Subleases & Housing', 'Single Room for Rent, 5 min walk from North Campus', 6500, 0, 'Good', 'Attached bathroom, cooler included', 'North Campus Hostel Gate', ['single-room', 'rent'], 'Quiet single room, ideal for final-year students preparing for placements. Deposit negotiable.', { d: 4 }),
  L(7, 'Subleases & Housing', '3-Bed Shared Flat (1 Bed Open) at Krishna Nagar', 5000, 0, 'Good', 'Kitchen, fridge, washing machine', 'Krishna Nagar Market', ['flat', 'shared', 'sublease'], 'Flatmates are all senior students. Walkable to the Mathura railway station.', { d: 6 }),
  L(0, 'Subleases & Housing', 'Girls PG Bed Available, Safe Locality (Chaumuhan)', 4200, 0, 'Good', 'CCTV, warden on site', 'GLA Main Gate', ['girls-pg', 'safe'], 'I am moving out after graduation. Prefer a female student from GLA for the handover.', { d: 1 }),
  L(2, 'Subleases & Housing', 'Furnished Studio, Short-Term (Jan-Jun)', 7500, 0, 'Like New', 'Bed, wardrobe, AC, kitchenette', 'GLA Main Gate', ['studio', 'short-term'], 'Perfect for 6-month internship or semester-long stays. 6-month deposit required.', { d: 3, st: 'reserved', by: 4, agreed: 7200 }),
];

/* ---------------------------------------------------------------- WANTED */
const WANTED_SEED = [
  { u: 0, title: 'Need DAA lab manual and previous-year papers', desc: 'Looking for the Design and Analysis of Algorithms lab manual and last 3 years of PYQs for 4th year revision.', budget: '₹100-250', zone: 'Central Library', urgency: 'This week', category: 'Textbooks & Notes', offers: [{ u: 2, amount: 150, message: 'I have the manual plus 2 years of PYQs. Can meet at the library.' }], d: 2 },
  { u: 0, title: 'Looking for a second-hand mechanical keyboard', desc: 'Prefer a TKL with blue or brown switches, any brand, should be in good condition.', budget: '₹1500-2500', zone: 'Hostel Block C', urgency: 'Flexible', category: 'Electronics & Calculators', offers: [{ u: 5, amount: 2200, message: 'I have a Redragon K552 with brown switches. Barely used.' }], d: 5 },
  { u: 1, title: 'Need a Raspberry Pi 4 (4GB) for a mini-project', desc: 'Will use it for an IoT project till May. Willing to rent also.', budget: '₹2500-4000', zone: 'Electronics Lab Block', urgency: 'Within 10 days', category: 'Lab Equipment', offers: [], d: 3 },
  { u: 2, title: 'Want a hostel mattress topper (single bed)', desc: 'Need a thick foam topper, clean and without stains.', budget: '₹600-900', zone: 'Hostel Block B', urgency: 'Flexible', category: 'Dorm & Furniture', offers: [{ u: 6, amount: 750, message: 'I have a 2-inch memory foam topper in good shape.' }], d: 4 },
  { u: 3, title: 'Need an engineering graphics drawing board', desc: 'A2 or A3 size, with T-square if possible.', budget: '₹300-600', zone: 'Workshop Block', urgency: 'This week', category: 'Lab Equipment', offers: [], d: 6 },
  { u: 4, title: 'Looking for a cycle on rent for 3 months', desc: 'Internship at Mathura Refinery area, need a daily commute option.', budget: '₹300/month', zone: 'North Campus', urgency: 'Urgent', category: 'Campus Gear & Merch', offers: [{ u: 7, amount: 350, message: 'My Hero Sprint is available. We can meet near North Campus parking.' }], d: 1 },
  { u: 5, title: 'Wanted: Casio fx-991ES Plus or EX calculator', desc: 'Need before end-semester exams.', budget: '₹500-900', zone: 'Engineering Block', urgency: 'Urgent', category: 'Electronics & Calculators', offers: [{ u: 1, amount: 850, message: 'I have an fx-991EX in great condition.' }], d: 2, status: 'open' },
  { u: 6, title: 'Need CLRS or any Algorithms book for sem 5', desc: 'Ok with older editions as long as it is readable.', budget: '₹300-500', zone: 'Central Library', urgency: 'Flexible', category: 'Textbooks & Notes', offers: [], d: 7 },
  { u: 7, title: 'Looking for a flatmate-friendly room near NH-19', desc: 'Single room or shared flat, 4-6k per month. Must have WiFi.', budget: '₹4000-6000/month', zone: 'Near Main Gate', urgency: 'Within 2 weeks', category: 'Subleases & Housing', offers: [{ u: 5, amount: 4500, message: 'My double-sharing PG bed is open from December.' }], d: 3 },
  { u: 0, title: 'Need a good quality study lamp (rechargeable)', desc: 'LED lamp, adjustable brightness, good for night study.', budget: '₹300-600', zone: 'Hostel Block C', urgency: 'Flexible', category: 'Dorm & Furniture', offers: [], d: 8, status: 'fulfilled' },
  { u: 3, title: 'Need previous-year Thermodynamics solved papers', desc: 'Last 4 years ideally with solutions.', budget: '₹100-200', zone: 'Mechanical Block', urgency: 'This week', category: 'Textbooks & Notes', offers: [{ u: 0, amount: 120, message: 'I have scanned solved papers from 2021-2024. Can share both PDFs and a printed copy.' }], d: 9, status: 'closed' },
  { u: 4, title: 'Want a white lab coat (Pharmacy / Chemistry)', desc: 'Size L, in good condition.', budget: '₹150-300', zone: 'Chemistry Lab', urgency: 'Within 10 days', category: 'Lab Equipment', offers: [], d: 4 },
];

/* ------------------------------------------------------------------ HUBS */
const HUB_SEED = [
  { zone: 'North Campus', name: 'North Campus Hostel Exchange Desk', hours: '9:00 AM - 7:00 PM', status: 'Open', statusCls: 'pill-mint', cctvMonitored: true, itemsCount: 24 },
  { zone: 'Main Campus', name: 'Central Library Handover Counter', hours: '10:00 AM - 6:00 PM', status: 'Open', statusCls: 'pill-mint', cctvMonitored: true, itemsCount: 17 },
  { zone: 'Main Campus', name: 'Main Gate Security Cabin', hours: '8:00 AM - 8:00 PM', status: 'Open', statusCls: 'pill-mint', cctvMonitored: true, itemsCount: 12 },
  { zone: 'Boys Hostel', name: 'Hostel Block C Common Room', hours: '4:00 PM - 9:00 PM', status: 'Closing Soon', statusCls: 'pill-amber', cctvMonitored: true, itemsCount: 9 },
  { zone: 'Engineering Block', name: 'Engineering Block Lobby Desk', hours: '9:00 AM - 5:00 PM', status: 'Open', statusCls: 'pill-mint', cctvMonitored: true, itemsCount: 14 },
  { zone: 'Girls Hostel', name: 'Girls Hostel Reception Exchange Point', hours: '10:00 AM - 7:00 PM', status: 'Closed', statusCls: 'pill-rose', cctvMonitored: true, itemsCount: 6 },
];

/* --------------------------------------------------------------- BUNDLES */
const GRADS = [
  'linear-gradient(135deg,#8a9db8,#5a7290)',
  'linear-gradient(135deg,#d9a066,#b36b3a)',
  'linear-gradient(135deg,#7fb69e,#4a8b73)',
  'linear-gradient(135deg,#b08fc7,#7a5a96)',
  'linear-gradient(135deg,#e0a1a1,#b56363)',
  'linear-gradient(135deg,#9fb5d6,#5f7fae)',
];
const senior = (name, major) => ({
  name,
  major,
  initials: name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase(),
  avCls: 'avatar-dk',
  isSenior: true,
});

const BUNDLE_SEED = [
  { title: 'Hostel Starter Kit (Bucket, Mug, Bedsheets, Extension Board)', price: 1500, retailPrice: 3200, items: ['Bucket + mug set', '2 bedsheets + pillow covers', '4-socket extension board', 'Mosquito net', 'Clothes drying stand', 'Wall hooks pack'], note: 'Everything a first-year needs on day one. Used for a single year.', seller: senior('Rohan Gupta', "B.Tech ME '26"), cat: 'dorm', zone: 'North Campus Hostel Loading Zone', includesDolly: true },
  { title: 'B.Tech CSE Sem 5-6 Book Pack', price: 1800, retailPrice: 4200, items: ['Operating System Concepts (Galvin)', 'DBMS Korth 6th Ed', 'Let Us C', 'DAA handwritten notes', 'PYQs 2021-2025'], note: 'Handwritten notes included, marked with important topics.', seller: senior('Neha Singh', "B.Tech CSE '27"), cat: 'eecs', zone: 'Central Library Entrance', includesDolly: false },
  { title: 'Hostel Kitchen Combo (Induction, Kettle, Tiffin)', price: 1900, retailPrice: 4100, items: ['1500W induction cooktop', '1.5L electric kettle', '3-tier steel tiffin', 'Kadhai + tawa', 'Cooking utensils set'], note: 'Check hostel rules on cooking appliances before purchase.', seller: senior('Mohit Chaudhary', "B.Tech Civil '26"), cat: 'kitchen', zone: 'Hostel Block A Gate', includesDolly: true },
  { title: 'Study Furniture Set (Table, Chair, Book Rack)', price: 2600, retailPrice: 5800, items: ['Foldable study table', 'Ergonomic chair', '4-shelf wooden book rack'], note: 'Sold together only. Can arrange pickup with a loader.', seller: senior('Vikram Yadav', "B.Tech EE '26"), cat: 'furniture', zone: 'North Campus Parking', includesDolly: true },
  { title: 'Electronics Lab Pack (Arduino + Multimeter + Soldering Kit)', price: 2400, retailPrice: 5200, items: ['Arduino Uno R3 kit', 'Digital multimeter', '25W soldering iron + stand', 'Breadboard + jumper wires', 'Component box'], note: 'Perfect for EE/ECE project work and mini-projects.', seller: senior('Aarav Sharma', "B.Tech ECE '26"), cat: 'eecs', zone: 'Electronics Lab Block', includesDolly: false },
  { title: 'Design Studio Kit (Drawing Board, T-Square, Sketchbooks)', price: 1300, retailPrice: 2900, items: ['A2 drawing board', 'T-square + mini drafter', 'Set squares + compass', '3 sketchbooks', 'Pencil and colour set'], note: 'Ideal for architecture and engineering graphics students.', seller: senior('Ananya Mishra', "B.Tech IT '26"), cat: 'studio', zone: 'Workshop Block', includesDolly: false },
  { title: 'B.Pharm Lab Essentials Pack', price: 1100, retailPrice: 2600, items: ['2 lab coats (size M)', 'Practical record files', 'Pharmaceutics notes', 'Mortar + pestle', 'Safety goggles'], note: 'Sold by a final-year pharmacy student, everything is clean and in good condition.', seller: senior('Sneha Agarwal', "B.Pharm '26"), cat: 'mcat', zone: 'Pharmacy Block Lobby', includesDolly: false },
  { title: 'Complete Room Move-Out Combo (Cooler + Mattress + Trunk)', price: 5200, retailPrice: 11500, items: ['Symphony Diet 12T cooler', '4-inch single mattress', 'Steel storage trunk', 'Study table', 'Bucket + mug set', 'Extension board'], note: 'Whole room sold in one go. Pickup before the semester ends, trolley available.', seller: senior('Rohan Gupta', "B.Tech ME '26"), cat: 'all', zone: 'North Campus Hostel Loading Zone', includesDolly: true, claimed: true },
].map((b, i) => ({ ...b, savings: b.retailPrice - b.price, grad: GRADS[i % GRADS.length] }));

/* ------------------------------------------------------------------ MAIN */
(async () => {
  try {
    if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI missing in .env');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    console.log('DB host:', mongoose.connection.host, '| DB name:', mongoose.connection.name);

    const emails = USER_SEED.map((u) => u.email.toLowerCase());

    if (process.argv.includes('--reset')) {
      const old = await User.find({ email: { $in: emails } }).select('_id');
      const ids = old.map((u) => u._id);
      await Promise.all([
        Listing.deleteMany({ sellerId: { $in: ids } }),
        Wanted.deleteMany({ user: { $in: ids } }),
        User.deleteMany({ _id: { $in: ids } }),
        Hub.deleteMany({}),
        Bundle.deleteMany({}),
      ]);
      console.log('Old mock data cleared');
    }

    // Users
    await User.insertMany(
      await Promise.all(
        USER_SEED.map(async ({ password, ...rest }) => ({
          ...rest,
          passwordHash: await bcrypt.hash(password, 10),
          campusId: CAMPUS,
          isVerified: true,
        }))
      )
    );

    // Look users up by email so the order always matches USER_SEED
    const found = await User.find({ email: { $in: emails } });
    const byEmail = Object.fromEntries(found.map((u) => [u.email.toLowerCase(), u]));
    const users = USER_SEED.map((u) => byEmail[u.email.toLowerCase()]);
    const missing = USER_SEED.filter((u, i) => !users[i]).map((u) => u.email);
    if (missing.length) throw new Error('Users not found after insert: ' + missing.join(', '));

    const uid = (i) => users[i]._id;

    // Listings
    const listings = LISTING_SEED.map((l) => {
      const doc = {
        title: l.title,
        desc: l.desc,
        price: l.price,
        category: l.category,
        courseCode: l.code || '',
        condition: l.condition,
        conditionBadge: l.conditionBadge,
        meetupLocation: l.meetupLocation,
        tags: l.tags,
        images: img(l.title),
        campusId: CAMPUS,
        sellerId: uid(l.s),
        status: l.st || 'available',
        createdAt: daysAgo(l.d || 1),
        updatedAt: daysAgo(l.d || 1),
      };
      if (l.originalPrice) doc.originalPrice = l.originalPrice;
      if (l.st === 'reserved') { doc.reservedFor = uid(l.by); doc.agreedPrice = l.agreed; }
      if (l.st === 'sold') { doc.reservedFor = uid(l.by); doc.agreedPrice = l.agreed; doc.soldAt = daysAgo(1); }
      return doc;
    });
    await Listing.insertMany(listings);

    // Wanted
    await Wanted.insertMany(
      WANTED_SEED.map((w) => ({
        user: uid(w.u),
        campusId: CAMPUS,
        title: w.title,
        desc: w.desc,
        budget: w.budget,
        zone: w.zone,
        urgency: w.urgency,
        category: w.category,
        status: w.status || 'open',
        offers: w.offers.map((o) => ({ user: uid(o.u), amount: o.amount, message: o.message, createdAt: daysAgo(Math.max(w.d - 1, 0)) })),
        createdAt: daysAgo(w.d),
        updatedAt: daysAgo(w.d),
      }))
    );

    // Hubs + Bundles
    await Hub.insertMany(HUB_SEED);
    await Bundle.insertMany(BUNDLE_SEED);

    console.log(`Seeded: ${users.length} users, ${listings.length} listings, ${WANTED_SEED.length} wanted posts, ${HUB_SEED.length} hubs, ${BUNDLE_SEED.length} bundles`);
    console.log('Login -> neha@gla.ac.in / Neha892354');
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();
