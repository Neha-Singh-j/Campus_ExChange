/**
 * CampusZon Indian Campuses Seed Data
 * Fallback dataset for in-memory mode when MongoDB is unavailable.
 */

const initialListings = [
  {
    id: "item-1",
    title: "Introduction to Algorithms (CLRS) 3rd Ed.",
    courseCode: "BCS-301",
    category: "Textbooks & Courseware",
    cat: "textbooks",
    price: 450,
    originalPrice: 1200,
    origPrice: 1200,
    discount: "62% off",
    condition: "Good",
    conditionBadge: "Clean pages, minimal pencil notes",
    badge: "COURSE MATCHED",
    badgeType: "royal",
    badgeCls: "badge-course",
    meetupLocation: "Central Library Entrance",
    loc: "Central Library Entrance",
    seller: {
      name: "Neha S.",
      role: "4th Year • GLA Mathura",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
      rating: 4.9,
      verified: true,
      cls: "4th Yr",
      hub: "GLA Mathura",
      initials: "NS",
      avCls: "avatar-ml"
    },
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
    tags: ["DSA", "Algorithms", "Hardcover"],
    isWishlisted: true,
    campusId: "gla"
  },
  {
    id: "item-2",
    title: "Ergonomic Mesh Hostel Desk Chair",
    courseCode: "Hostel Living",
    category: "Dorm & Furniture",
    cat: "dorm",
    price: 950,
    originalPrice: 2800,
    origPrice: 2800,
    discount: "66% off",
    condition: "Like New",
    conditionBadge: "Adjustable lumbar support, pneumatic gas lift",
    badge: "DORM PICKUP",
    badgeType: "emerald",
    badgeCls: "badge-dorm",
    meetupLocation: "North Campus Hostel Gate",
    loc: "North Campus Hostel Gate",
    seller: {
      name: "Aarav S.",
      role: "3rd Year • Hostel Block B",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
      rating: 4.8,
      verified: true,
      cls: "3rd Yr",
      hub: "Hostel Block B",
      initials: "AS",
      avCls: "avatar-dk"
    },
    image: "https://images.unsplash.com/photo-1580481077195-c2901a6134b2?auto=format&fit=crop&w=600&q=80",
    tags: ["Mesh", "Chair", "Hostel Pickup"],
    isWishlisted: false,
    campusId: "gla"
  },
  {
    id: "item-3",
    title: "Casio fx-991EX Classwiz Scientific Calculator",
    courseCode: "BAS-203",
    category: "Electronics & Calculators",
    cat: "electronics",
    price: 800,
    originalPrice: 1495,
    origPrice: 1495,
    discount: "46% off",
    condition: "Like New",
    conditionBadge: "Approved for University End-Sem Exams",
    badge: "TECH TESTED",
    badgeType: "cyan",
    badgeCls: "badge-tech",
    meetupLocation: "Block A Central Atrium",
    loc: "Block A Central Atrium",
    seller: {
      name: "Priya V.",
      role: "2nd Year • Galgotias Noida",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
      rating: 5.0,
      verified: true,
      cls: "2nd Yr",
      hub: "Galgotias Noida",
      initials: "PV",
      avCls: "avatar-st"
    },
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80",
    tags: ["Scientific", "Casio", "Exams"],
    isWishlisted: true,
    campusId: "galgotias"
  },
  {
    id: "item-4",
    title: "Sony WH-1000XM4 Wireless Noise Canceling Headphones",
    courseCode: "Study Focus",
    category: "Electronics & Calculators",
    cat: "electronics",
    price: 7500,
    originalPrice: 19990,
    origPrice: 19990,
    discount: "62% off",
    condition: "Like New",
    conditionBadge: "Box & Case Included. 30hr battery backup",
    badge: "HIGH DEMAND",
    badgeType: "amber",
    badgeCls: "badge-high",
    meetupLocation: "Central Library Desk",
    loc: "Central Library Desk",
    seller: {
      name: "Rohan G.",
      role: "4th Year • GLA Noida",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
      rating: 4.95,
      verified: true,
      cls: "4th Yr",
      hub: "GLA Noida",
      initials: "RG",
      avCls: "avatar-ar"
    },
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    tags: ["ANC", "30hr Battery", "Bluetooth"],
    isWishlisted: false,
    campusId: "gla-noida"
  },
  {
    id: "item-5",
    title: "Symphony Personal Air Cooler (12L)",
    courseCode: "Hostel Essential",
    category: "Dorm & Furniture",
    cat: "dorm",
    price: 3000,
    originalPrice: 5990,
    origPrice: 5990,
    discount: "50% off",
    condition: "Good",
    conditionBadge: "Clean pads, quiet motor, hostel room friendly",
    badge: "READY FOR MOVE-IN",
    badgeType: "emerald",
    badgeCls: "badge-move",
    meetupLocation: "Boys & Girls Hostel Gate",
    loc: "Boys & Girls Hostel Gate",
    seller: {
      name: "Ananya M.",
      role: "3rd Year • GL Bajaj",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&q=80",
      rating: 4.7,
      verified: true,
      cls: "3rd Yr",
      hub: "GL Bajaj",
      initials: "AM",
      avCls: "avatar-jm"
    },
    image: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=600&q=80",
    tags: ["Cooler", "Hostel", "Clean"],
    isWishlisted: false,
    campusId: "gl-bajaj"
  },
  {
    id: "item-6",
    title: "Chemistry Lab Coat & Safety Goggles Set",
    courseCode: "BCH-101",
    category: "Lab Equipment",
    cat: "lab",
    price: 220,
    originalPrice: 550,
    origPrice: 550,
    discount: "60% off",
    condition: "Good",
    conditionBadge: "Size M • Freshly washed cotton coat",
    badge: "COURSE ESSENTIAL",
    badgeType: "royal",
    badgeCls: "badge-essential",
    meetupLocation: "Block A1 Main Reception",
    loc: "Block A1 Main Reception",
    seller: {
      name: "Sneha A.",
      role: "2nd Year • Chandigarh Univ.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
      rating: 4.9,
      verified: true,
      cls: "2nd Yr",
      hub: "Chandigarh Univ.",
      initials: "SA",
      avCls: "avatar-cb"
    },
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
    tags: ["Chemistry", "Lab Coat", "Goggles"],
    isWishlisted: true,
    campusId: "chandigarh-university"
  }
];

const initialBundles = [
  {
    id: "bundle-1",
    title: 'Senior STEM Dorm Starter Lot',
    price: 115,
    retailPrice: 390,
    savings: 275,
    items: ['Ergonomic Desk Chair', 'Desk Lamp + LED Strip', 'Storage Bins ×4', 'Mini Whiteboard', 'Dorm Fan', 'Study Lamp'],
    note: 'Full setup perfect for incoming freshmen or transfers.',
    seller: {
      name: 'Tyler R.',
      major: "ChemE '25",
      initials: 'TR',
      avCls: 'avatar-dk',
      isSenior: true
    },
    cat: 'dorm',
    zone: 'Unit 2 Towle Hall Loading Zone',
    includesDolly: true,
    grad: 'linear-gradient(135deg,#8a9db8,#5a7290)'
  },
  {
    id: "bundle-2",
    title: 'EECS Dual-Monitor Coding Rig',
    price: 175,
    retailPrice: 520,
    savings: 345,
    items: ['27-in 1080p Monitor ×2', 'Monitor Stand Riser', 'Mechanical Keyboard', 'USB-C Hub', 'Cable Management Kit', 'Desk Mat XL'],
    note: 'Complete battle-station minus the PC — plug and study.',
    seller: {
      name: 'Kevin L.',
      major: "EECS '25",
      initials: 'KL',
      avCls: 'avatar-mw',
      isSenior: true
    },
    cat: 'eecs',
    zone: 'Soda Hall Loading Dock',
    includesDolly: true,
    grad: 'linear-gradient(135deg,#4a6080,#2d4060)'
  },
  {
    id: "bundle-3",
    title: 'Apartment Move-Out Kitchen Pack',
    price: 85,
    retailPrice: 260,
    savings: 175,
    items: ['12-piece Cookware Set', 'Rice Cooker', 'Dish Rack', 'Utensil Set', 'Storage Containers ×6', 'Dish Soap Dispenser'],
    note: 'Everything for your first off-campus kitchen setup.',
    seller: {
      name: 'Priya S.',
      major: "Nutrition '25",
      initials: 'PS',
      avCls: 'avatar-cb',
      isSenior: true
    },
    cat: 'kitchen',
    zone: 'Southside Loading Zone',
    includesDolly: false,
    grad: 'linear-gradient(135deg,#c4a882,#9a7a55)'
  },
  {
    id: "bundle-4",
    title: 'Cozy Dorm Living Furniture Set',
    price: 95,
    retailPrice: 310,
    savings: 215,
    items: ['Bed Riser Set ×6', 'Storage Ottoman', '3-Tier Bookshelf', 'Over-Door Organizer', 'Command Strip Hooks ×20', 'Lap Desk'],
    note: 'Transform any bare dorm into a cozy living space.',
    seller: {
      name: 'Mia C.',
      major: "Psych '25",
      initials: 'MC',
      avCls: 'avatar-st',
      isSenior: true
    },
    cat: 'furniture',
    zone: 'Unit 1 Courtyard',
    includesDolly: true,
    grad: 'linear-gradient(135deg,#b8c8e0,#8098b8)'
  },
  {
    id: "bundle-5",
    title: 'Pre-Med MCAT & Lab Mastery Kit',
    price: 60,
    retailPrice: 195,
    savings: 135,
    items: ['MCAT Prep Books ×3', 'Molecular Model Kit', 'Lab Notebook Pack', 'Highlighter Set', 'Anatomy Flash Cards'],
    note: 'Everything a pre-med needs — without the sticker shock.',
    seller: {
      name: 'Anika P.',
      major: "MCB '25",
      initials: 'AP',
      avCls: 'avatar-jm',
      isSenior: true
    },
    cat: 'mcat',
    zone: 'Latimer Hall Dock',
    includesDolly: false,
    grad: 'linear-gradient(135deg,#9ab8a0,#6a9070)'
  },
  {
    id: "bundle-6",
    title: 'Studio Living Complete Pack',
    price: 120,
    retailPrice: 380,
    savings: 260,
    items: ['3-Drawer Dresser', 'Wardrobe Organizer', 'Full-Length Mirror', 'Floor Lamp', 'Area Rug 4×6', 'Blackout Curtains'],
    note: 'Studio-ready essentials for off-campus or grad housing.',
    seller: {
      name: 'Dani O.',
      major: "Arch '25",
      initials: 'DO',
      avCls: 'avatar-ep',
      isSenior: true
    },
    cat: 'studio',
    zone: 'Clark Kerr Complex',
    includesDolly: true,
    grad: 'linear-gradient(135deg,#c0b0d0,#9080b0)'
  }
];

const initialWanted = [
  {
    id: "wanted-1",
    title: "Need DAA lab manual and previous-year papers",
    desc: "Looking for the Design and Analysis of Algorithms lab manual and PYQs. Willing to pick up anywhere on campus.",
    budget: "₹150–₹250",
    border: "#ef4444",
    initials: "NS",
    avCls: "avatar-cb",
    name: "Neha S.",
    course: "B.Tech CSE • 4th Yr",
    timeAgo: "12m ago",
    tags: [
      { t: "Urgent (This Week)", cls: "chip-red" },
      { t: "Course Material", cls: "chip-blue" }
    ],
    zone: "Central Library Entrance",
    activity: "● 4 offers received",
    actColor: "#22c55e",
    urgency: "urgent",
    category: "Textbooks & Notes",
    campusId: "gla"
  },
  {
    id: "wanted-2",
    title: "Looking for a hostel mattress topper (single bed)",
    desc: "Need a clean foam topper for hostel bed. Can pick up from hostel gate.",
    budget: "Up to ₹800",
    border: "#0c6b3e",
    initials: "PV",
    avCls: "avatar-dk",
    name: "Priya V.",
    course: "B.Tech CSE • 2nd Yr",
    timeAgo: "1h ago",
    tags: [
      { t: "Dorm Living", cls: "chip-green" },
      { t: "This Week", cls: "chip-grey" }
    ],
    zone: "Hostel Reception Desk",
    activity: "● 2 offers received",
    actColor: "#22c55e",
    urgency: "this_week",
    category: "Dorm & Living",
    campusId: "galgotias"
  },
  {
    id: "wanted-3",
    title: "Wanted: Casio fx-991EX calculator",
    desc: "Need before end-semester exams. Can meet at Academic Block reception.",
    budget: "₹600–₹850",
    border: "#0f1fa8",
    initials: "RG",
    avCls: "avatar-st",
    name: "Rohan G.",
    course: "B.Tech ECE • 3rd Yr",
    timeAgo: "2h ago",
    tags: [
      { t: "Electronics & Gear", cls: "chip-blue" },
      { t: "Urgent", cls: "chip-red" }
    ],
    zone: "Academic Block Reception",
    activity: "● 1 offer received",
    actColor: "#22c55e",
    urgency: "urgent",
    category: "Electronics & Gear",
    campusId: "gla-noida"
  }
];

const initialSearchResults = [
  {
    title: 'Campbell Biology 12th Ed. + BIO 1A Lab Manual Bundle',
    price: 58,
    retailPrice: 210,
    badge: 'SYLLABUS MATCH',
    badgeColor: '#065f46',
    grad: 'linear-gradient(135deg,#4a7a5a,#2d5a3a)',
    seller: 'Maya L.',
    initials: 'ML',
    avCls: 'avatar-ml',
    rating: 4.9,
    dist: '0.2mi',
    desc: 'Complete bundle: textbook + official lab manual. Highlighted but all readable. Perfect for BIO 1A.',
    courseCode: 'BIO 1A',
    department: 'Molecular & Cell Biology',
    condition: 'Good',
    sameDay: true,
    verifiedEdu: true
  },
  {
    title: 'BIO 1A Dissection Kit & Precision Tweezers',
    price: 15,
    retailPrice: 48,
    badge: 'LAB REQUIRED',
    badgeColor: '#1d3fbf',
    grad: 'linear-gradient(135deg,#5a7a9a,#3a5a7a)',
    seller: 'David K.',
    initials: 'DK',
    avCls: 'avatar-dk',
    rating: 5.0,
    dist: '0.4mi',
    desc: 'Full dissection kit in case. All tools present, clean and sanitized. Meets lab requirements.',
    courseCode: 'BIO 1A',
    department: 'Molecular & Cell Biology',
    condition: 'Like New',
    sameDay: true,
    verifiedEdu: true
  },
  {
    title: 'Official Lab Coat Size Small',
    price: 12,
    retailPrice: 55,
    badge: 'OSHA COMPLIANT',
    badgeColor: '#8a3b12',
    grad: 'linear-gradient(135deg,#d0c8b8,#a8a098)',
    seller: 'Sarah T.',
    initials: 'ST',
    avCls: 'avatar-st',
    rating: 4.8,
    dist: '0.1mi',
    desc: 'White lab coat, size S, lightly worn. OSHA-compliant for all Latimer Hall labs.',
    courseCode: 'BIO 1A',
    department: 'Molecular & Cell Biology',
    condition: 'Like New',
    sameDay: true,
    verifiedEdu: true
  },
  {
    title: 'Biology 1A Complete Handwritten Study Guides & Exam Prep Flashcards',
    price: 18,
    retailPrice: null,
    badge: 'INSTANT BUY',
    badgeColor: '#065f46',
    grad: 'linear-gradient(135deg,#c8c090,#a8a070)',
    seller: 'Alex R.',
    initials: 'AR',
    avCls: 'avatar-ar',
    rating: 5.0,
    dist: '0.3mi',
    desc: 'Comprehensive study guides for all BIO 1A exams. Includes flashcard deck for lab practicals.',
    courseCode: 'BIO 1A',
    department: 'Molecular & Cell Biology',
    condition: 'Like New',
    sameDay: true,
    verifiedEdu: true,
    hasInstant: true
  },
  {
    title: 'Mini Centrifuge & Tube Rack',
    price: 45,
    retailPrice: 120,
    badge: 'LAB GRADE',
    badgeColor: '#1d3fbf',
    grad: 'linear-gradient(135deg,#788090,#505870)',
    seller: 'Jordan M.',
    initials: 'JM',
    avCls: 'avatar-jm',
    rating: 4.7,
    dist: '0.6mi',
    desc: 'Mini centrifuge (6000 RPM max) + 24-slot tube rack. Tested and working, includes power adapter.',
    courseCode: 'BIO 1A',
    department: 'Molecular & Cell Biology',
    condition: 'Good',
    sameDay: false,
    verifiedEdu: true
  },
  {
    title: 'Biological Science 7th Edition',
    price: 35,
    retailPrice: 180,
    badge: 'COURSE TEXT',
    badgeColor: '#0c6b3e',
    grad: 'linear-gradient(135deg,#4a6a4a,#2a4a2a)',
    seller: 'Chloe B.',
    initials: 'CB',
    avCls: 'avatar-cb',
    rating: 4.9,
    dist: '0.5mi',
    desc: 'Freeman Biological Science 7th Ed. Light highlighting only. Great condition for BIO 1A.',
    courseCode: 'BIO 1A',
    department: 'Molecular & Cell Biology',
    condition: 'Acceptable',
    sameDay: true,
    verifiedEdu: true
  }
];

const initialWishlist = [
  {
    id: "item-1",
    title: "Calculus Stewart 9th Ed. Early Transcendentals",
    price: 45,
    seller: "Maya L.",
    initials: "ML",
    avCls: "avatar-ml",
    drop: "Dropped $10 (3h ago)",
    dropCls: "price-drop-green",
    hub: "Moffitt Library North Steps",
    label: "TEXTBOOK",
    condition: "Good",
    desc: "Vollhardt & Schore, 8th Ed. Perfect for Math 1A / 1B."
  },
  {
    id: "item-3",
    title: "TI-84 Plus CE Color Graphing Calculator",
    price: 65,
    seller: "Sarah T.",
    initials: "ST",
    avCls: "avatar-st",
    drop: "Save $80",
    dropCls: "price-drop-amber",
    hub: "MLK Student Union Lobby",
    label: "CALCULATOR",
    condition: "Includes Charger",
    desc: "Approved for Econ & Chem. Battery health 100%."
  },
  {
    id: "item-6",
    title: "Chem 3A/3B Lab Coat & Splash Goggles Set",
    price: 20,
    seller: "Chloe B.",
    initials: "CB",
    avCls: "avatar-cb",
    drop: "63% off",
    dropCls: "price-drop-green",
    hub: "Latimer Hall Courtyard",
    label: "LAB EQUIPMENT",
    condition: "Size M • OSHA Approved",
    desc: "Freshly laundered, zero chemical stains."
  }
];

const initialWatchlists = [
  {
    id: 'cw1',
    course: 'CS 61A',
    title: 'Structure and Interpretation of Computer Programs',
    maxPrice: 25.0,
    autoNotify: true,
    status: 'Monitoring',
    notifications: ['2 new matches today', 'Price drop: $22 seen']
  },
  {
    id: 'cw2',
    course: 'PHYSICS 7A',
    title: 'Physics for Scientists and Engineers',
    maxPrice: 40.0,
    autoNotify: true,
    status: 'Monitoring',
    notifications: ['1 new match today', 'Avg price: $38']
  }
];

const initialHubs = [
  {
    zone: 'ZONE ALPHA',
    name: 'Central Library Entrance',
    hours: 'Mon–Fri 8am–10pm · Sat–Sun 10am–8pm',
    status: 'Open',
    statusCls: 'pill-mint',
    cctvMonitored: true,
    itemsCount: 3
  },
  {
    zone: 'ZONE BETA',
    name: 'Academic Block Lobby',
    hours: 'Daily 8am–8pm · Extended during Exams',
    status: 'Open',
    statusCls: 'pill-mint',
    cctvMonitored: true,
    itemsCount: 2
  },
  {
    zone: 'ZONE DELTA',
    name: 'Main Gate Security Desk',
    hours: '24/7 · 365 Days per Year',
    status: 'Always Open',
    statusCls: 'pill-blue',
    cctvMonitored: true,
    itemsCount: 1
  }
];

module.exports = {
  initialListings,
  initialBundles,
  initialWanted,
  initialSearchResults,
  initialWishlist,
  initialWatchlists,
  initialHubs
};
