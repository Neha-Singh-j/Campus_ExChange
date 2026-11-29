// Campus configuration for multi-campus Campus Exchange.
// DEFAULT_CAMPUS_ID can be overridden with VITE_CAMPUS_ID (default "gla").

const campusEntry = (id, name, short, city, region, domain, label, meetupSpots) => ({
  id,
  name,
  short,
  city,
  region,
  domain,
  currency: '₹',
  label,
  meetupSpots,
});

export const CAMPUSES = [
  campusEntry(
    'gla',
    'GLA University, Mathura Campus',
    'GLA Mathura',
    'Mathura, Uttar Pradesh',
    'Mathura & Uttar Pradesh',
    'gla.ac.in',
    'GLA • Mathura Campus',
    [
      'Central Library Entrance',
      'Main Gate Security Desk',
      'Engineering Block Lobby',
      'Canteen / Food Court',
      'North Campus Hostel Gate',
    ]
  ),
  campusEntry(
    'gla-noida',
    'GLA University, Noida Campus',
    'GLA Noida',
    'Greater Noida, Uttar Pradesh',
    'Noida & Delhi NCR',
    'gla.ac.in',
    'GLA • Noida Campus',
    [
      'Academic Block Reception',
      'Central Library Desk',
      'Main Gate Security Cabin',
      'Student Cafeteria',
      'Hostel Gate',
    ]
  ),
  campusEntry(
    'galgotias',
    'Galgotias University, Noida Campus',
    'Galgotias Univ.',
    'Greater Noida, Uttar Pradesh',
    'Noida & Delhi NCR',
    'galgotiasuniversity.edu.in',
    'Galgotias • Noida Campus',
    [
      'Block A Central Atrium',
      'Central Library Lobby',
      'Main Gate Security Desk',
      'Food Court / Cafeteria',
      'Hostel Reception Desk',
    ]
  ),
  campusEntry(
    'gl-bajaj',
    'GL Bajaj Institute of Technology & Management',
    'GL Bajaj',
    'Greater Noida, Uttar Pradesh',
    'Noida & Delhi NCR',
    'glbitm.ac.in',
    'GL Bajaj • Greater Noida',
    [
      'Main Academic Block Lobby',
      'Central Library Entrance',
      'Gate 1 Security Desk',
      'Student Canteen',
      'Boys & Girls Hostel Gate',
    ]
  ),
  campusEntry(
    'amity-noida',
    'Amity University, Noida',
    'Amity Noida',
    'Sector 125, Noida, UP',
    'Noida & Delhi NCR',
    'amity.edu',
    'Amity • Noida Campus',
    [
      'E-Block Central Library',
      'H-Block Food Court',
      'Gate 1 Security Desk',
      'I-Block Auditorium Plaza',
      'Hostel Complex Reception',
    ]
  ),
  campusEntry(
    'sharda',
    'Sharda University, Greater Noida',
    'Sharda Univ.',
    'Greater Noida, Uttar Pradesh',
    'Noida & Delhi NCR',
    'sharda.ac.in',
    'Sharda • Greater Noida',
    [
      'Block 1 Main Reception',
      'Swami Vivekananda Library',
      'Gate 2 Security Cabin',
      'Nescafe & Food Plaza',
      'Mandela Hostel Gate',
    ]
  ),
  campusEntry(
    'bennett',
    'Bennett University, Greater Noida',
    'Bennett Univ.',
    'Greater Noida, Uttar Pradesh',
    'Noida & Delhi NCR',
    'bennett.edu.in',
    'Bennett • Greater Noida',
    [
      'A-Block Main Atrium',
      'Learning Resource Centre',
      'Main Gate Security Desk',
      'Student Mess & Cafe',
      'Hostel Block C Lobby',
    ]
  ),
  campusEntry(
    'jiit-noida',
    'Jaypee Institute of Information Technology (JIIT), Noida',
    'JIIT Noida',
    'Sector 62, Noida, UP',
    'Noida & Delhi NCR',
    'jiit.ac.in',
    'JIIT • Noida Sector 62',
    [
      'Learning Resource Centre',
      'Abbey Gate Security Desk',
      'Academic Block 1 Lobby',
      'Annapurna Cafeteria',
      'Hostel Reception Counter',
    ]
  ),
  campusEntry(
    'niet',
    'Noida Institute of Engineering & Technology (NIET)',
    'NIET',
    'Greater Noida, Uttar Pradesh',
    'Noida & Delhi NCR',
    'niet.co.in',
    'NIET • Greater Noida',
    [
      'Plot 19 Main Reception',
      'Central Library Hall',
      'Main Gate Security Post',
      'Campus Canteen',
      'Hostel Gate',
    ]
  ),
  campusEntry(
    'snu',
    'Shiv Nadar University, Delhi NCR',
    'Shiv Nadar Univ.',
    'Greater Noida, Uttar Pradesh',
    'Noida & Delhi NCR',
    'snu.edu.in',
    'SNU • Delhi NCR',
    [
      'Central Library Atrium',
      'Student Dining Hall 1',
      'Academic Block B Lobby',
      'Main Gate Security Post',
      'Hostel Cluster Courtyard',
    ]
  ),
  campusEntry(
    'dtu',
    'Delhi Technological University (DTU)',
    'DTU Delhi',
    'Rohini, New Delhi',
    'Noida & Delhi NCR',
    'dtu.ac.in',
    'DTU • Delhi NCR',
    [
      'Central Library Steps',
      'OAT & Student Center',
      'Main Gate Security Desk',
      'MicMac Canteen',
      'Hostel Complex Gate',
    ]
  ),
  campusEntry(
    'nsut',
    'Netaji Subhas University of Technology (NSUT)',
    'NSUT Delhi',
    'Dwarka, New Delhi',
    'Noida & Delhi NCR',
    'nsut.ac.in',
    'NSUT • Delhi NCR',
    [
      'Central Library Entrance',
      'Student Activity Centre',
      'Main Gate Security Desk',
      'Amul / Main Canteen',
      'Aryabhatta Hostel Gate',
    ]
  ),
  campusEntry(
    'ipu',
    'Guru Gobind Singh Indraprastha University (GGSIPU)',
    'GGSIPU Delhi',
    'Dwarka, New Delhi',
    'Noida & Delhi NCR',
    'ipu.ac.in',
    'GGSIPU • Dwarka NCR',
    [
      'UIEC Central Library',
      'E-Block Atrium',
      'Main Gate Security Desk',
      'University Canteen',
      'Shivalik Hostel Gate',
    ]
  ),
  campusEntry(
    'manav-rachna',
    'Manav Rachna University, Faridabad',
    'Manav Rachna',
    'Faridabad, Haryana (NCR)',
    'Noida & Delhi NCR',
    'mru.edu.in',
    'Manav Rachna • NCR',
    [
      'A-Block Central Atrium',
      'Vivekananda Library',
      'Gate 1 Security Desk',
      'Central Food Court',
      'Hostel Reception',
    ]
  ),
  campusEntry(
    'krmu',
    'K.R. Mangalam University, Gurugram',
    'KR Mangalam',
    'Gurugram, Haryana (NCR)',
    'Noida & Delhi NCR',
    'krmangalam.edu.in',
    'KR Mangalam • Gurugram NCR',
    [
      'Block A Reception',
      'Central Library',
      'Main Gate Security Cabin',
      'Cafeteria Courtyard',
      'Hostel Lobby',
    ]
  ),
  campusEntry(
    'chandigarh-university',
    'Chandigarh University',
    'Chandigarh Univ.',
    'Mohali, Punjab',
    'Punjab & Chandigarh',
    'cuchd.in',
    'Chandigarh University',
    [
      'Block A1 Main Reception',
      'Central Library Ground Floor',
      'Main Gate Security Hub',
      'Students Fountain Food Court',
      'NC Hostel Gate',
    ]
  ),
];

export const DEFAULT_CAMPUS_ID = import.meta.env?.VITE_CAMPUS_ID || 'gla';

const GENERIC_MEETUP_SPOTS = [
  'Central Library entrance',
  'Main Gate security desk',
  'Admin block lobby',
  'Canteen / food court',
  'Hostel gate',
];

/** Build a campus object for a name typed by the user that is not in the directory. */
export function makeCustomCampus(rawName) {
  const name = rawName.trim().replace(/\s+/g, ' ');
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'custom';
  return {
    id: `custom-${slug}`,
    name,
    short: name,
    city: 'Custom campus',
    region: 'Added by you',
    domain: 'campus.ac.in',
    currency: '₹',
    label: name,
    meetupSpots: GENERIC_MEETUP_SPOTS,
    custom: true,
  };
}

/** Case/diacritic-insensitive match on name, short name, city, region, domain. */
export function matchesCampus(campus, query) {
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const q = norm(query).trim();
  if (!q) return true;
  const hay = norm([campus.name, campus.short, campus.city, campus.region, campus.domain].join(' '));
  return q.split(/\s+/).every((token) => hay.includes(token));
}
