// ─── Fake data for demo ───────────────────────────────────────────

export const BARBERS = [
  {
    id: 'marcus',
    name: 'Marcus Webb',
    title: 'Master Barber & Owner',
    bio: 'With 18 years behind the chair, Marcus founded The Sharp Edge to bring old-school craft to a new generation. Trained in New York and Baltimore, he specializes in tapered fades, hot-towel shaves, and skin fades.',
    specialties: ['Skin Fade', 'Hot Towel Shave', 'Beard Design'],
    experience: '18 years',
    rating: 4.9,
    reviewCount: 312,
    bookings: 1842,
    image: null,
    color: '#C4A265',
    available: true,
    nextSlot: '10:30 AM',
  },
  {
    id: 'darnell',
    name: 'Darnell Price',
    title: 'Senior Barber',
    bio: 'Darnell brings artistic flair to every cut. Known for his razor-sharp lineups and creative designs, he is the go-to for clients who want to stand out.',
    specialties: ['Lineup', 'Hair Art', 'Drop Fade'],
    experience: '11 years',
    rating: 4.8,
    reviewCount: 198,
    bookings: 1204,
    image: null,
    color: '#6b8fa3',
    available: false,
    nextSlot: '1:00 PM',
  },
  {
    id: 'sofia',
    name: 'Sofia Reyes',
    title: 'Barber & Colorist',
    bio: 'Sofia blends traditional barbering with modern color techniques. She is Frederick\'s most-requested barber for textured hair and color work.',
    specialties: ['Color', 'Textured Hair', 'Locs'],
    experience: '7 years',
    rating: 4.9,
    reviewCount: 167,
    bookings: 934,
    image: null,
    color: '#a67c8a',
    available: true,
    nextSlot: '11:15 AM',
  },
  {
    id: 'tommy',
    name: 'Tommy Chen',
    title: 'Barber',
    bio: 'Tommy trained in Seoul and Tokyo before settling in Frederick. He brings precise scissor technique and an eye for modern Asian-inspired cuts.',
    specialties: ['Scissor Cut', 'Two-Block', 'Perm'],
    experience: '5 years',
    rating: 4.7,
    reviewCount: 89,
    bookings: 521,
    image: null,
    color: '#7a8f6b',
    available: true,
    nextSlot: '9:45 AM',
  },
];

export const SERVICES = [
  {
    category: 'Haircuts',
    items: [
      { name: 'Classic Cut', description: 'Scissors or clippers, styled to your preference.', price: 30, duration: 30 },
      { name: 'Skin Fade', description: 'Bald or skin fade blended to perfection.', price: 40, duration: 40 },
      { name: 'Drop Fade', description: 'Curved fade following the natural hairline.', price: 40, duration: 40 },
      { name: 'Scissor Cut', description: 'Full scissor work, textured and detailed.', price: 45, duration: 45 },
      { name: 'Kids Cut (12 & under)', description: 'Patient, gentle cuts for the little ones.', price: 22, duration: 25 },
      { name: 'Senior Cut (65+)', description: 'Discounted classic cut for our elders.', price: 22, duration: 25 },
    ],
  },
  {
    category: 'Shaves & Beard',
    items: [
      { name: 'Hot Towel Shave', description: 'Traditional straight-razor shave with hot towels.', price: 35, duration: 35 },
      { name: 'Beard Trim & Shape', description: 'Sculpted lines, trimmed to your style.', price: 20, duration: 20 },
      { name: 'Beard Design', description: 'Custom beard design and detailing.', price: 30, duration: 30 },
      { name: 'Beard Coloring', description: 'Cover grays or add dimension.', price: 40, duration: 40 },
    ],
  },
  {
    category: 'Combos',
    items: [
      { name: 'Cut + Beard', description: 'Haircut and beard trim combo.', price: 50, duration: 55 },
      { name: 'Cut + Shave', description: 'Haircut plus hot towel straight-razor shave.', price: 60, duration: 65 },
      { name: 'The Full Package', description: 'Cut, shave, beard design, and scalp massage.', price: 80, duration: 90 },
    ],
  },
  {
    category: 'Color & Specialty',
    items: [
      { name: 'Hair Color', description: 'Full color or highlights.', price: 65, duration: 60 },
      { name: 'Gray Blending', description: 'Natural-looking gray coverage.', price: 50, duration: 45 },
      { name: 'Perms', description: 'Korean and traditional perms.', price: 80, duration: 90 },
      { name: 'Scalp Treatment', description: 'Deep cleanse and scalp massage.', price: 25, duration: 20 },
    ],
  },
];

export const REVIEWS = [
  {
    id: 1,
    author: 'James R.',
    barber: 'marcus',
    rating: 5,
    date: '2025-03-28',
    text: 'Best fade in Frederick, period. Marcus has been cutting my hair for 6 years and I never leave disappointed. The vibe in this shop is exactly what a barbershop should feel like.',
    service: 'Skin Fade',
    verified: true,
    platform: 'Google',
  },
  {
    id: 2,
    author: 'Keisha M.',
    barber: 'sofia',
    rating: 5,
    date: '2025-03-25',
    text: 'Sofia is absolutely gifted. She did my son\'s locs and a cut for my husband in the same visit. The color work she does is unreal. We are never going anywhere else.',
    service: 'Locs + Cut',
    verified: true,
    platform: 'Google',
  },
  {
    id: 3,
    author: 'David K.',
    barber: 'darnell',
    rating: 5,
    date: '2025-03-22',
    text: 'Darnell turned my rough idea into actual art on the side of my head. People stop me on the street. 10/10 no notes.',
    service: 'Hair Art',
    verified: true,
    platform: 'Yelp',
  },
  {
    id: 4,
    author: 'Miguel F.',
    barber: 'marcus',
    rating: 5,
    date: '2025-03-20',
    text: 'The hot towel shave experience is worth every penny. You feel like a new man walking out. Marcus takes his time and it shows.',
    service: 'Hot Towel Shave',
    verified: true,
    platform: 'Google',
  },
  {
    id: 5,
    author: 'Andrew T.',
    barber: 'tommy',
    rating: 5,
    date: '2025-03-18',
    text: 'Tommy\'s two-block cut is incredible. Precise, clean, and exactly what I wanted. Walked in without an appointment and he fit me right in.',
    service: 'Two-Block Cut',
    verified: true,
    platform: 'Google',
  },
  {
    id: 6,
    author: 'Brianna L.',
    barber: 'sofia',
    rating: 4,
    date: '2025-03-15',
    text: 'Great experience overall. Sofia was patient and professional. The gray blending she did for my dad looks completely natural. Highly recommend.',
    service: 'Gray Blending',
    verified: true,
    platform: 'Facebook',
  },
];

export const WALK_IN_QUEUE = [
  { id: 'wq-1', name: 'Anthony Davis', service: 'Skin Fade', position: 1, estimatedWait: 12, barber: 'marcus', status: 'next' },
  { id: 'wq-2', name: 'Jake Morrison', service: 'Cut + Beard', position: 2, estimatedWait: 30, barber: 'sofia', status: 'waiting' },
  { id: 'wq-3', name: 'Carlos Rivera', service: 'Classic Cut', position: 3, estimatedWait: 45, barber: 'tommy', status: 'waiting' },
  { id: 'wq-4', name: 'Marcus Hill', service: 'Beard Trim', position: 4, estimatedWait: 55, barber: 'darnell', status: 'waiting' },
];

export const BOOKINGS = [
  { id: 'b-001', client: 'Tyler Scott', barber: 'marcus', service: 'Skin Fade', date: '2025-04-05', time: '10:30 AM', status: 'confirmed', amount: 40 },
  { id: 'b-002', client: 'Rachel Ngo', barber: 'sofia', service: 'Color', date: '2025-04-05', time: '11:00 AM', status: 'confirmed', amount: 65 },
  { id: 'b-003', client: 'Devon Pierce', barber: 'darnell', service: 'Drop Fade', date: '2025-04-05', time: '11:30 AM', status: 'confirmed', amount: 40 },
  { id: 'b-004', client: 'Nadia Williams', barber: 'tommy', service: 'Perms', date: '2025-04-05', time: '12:00 PM', status: 'confirmed', amount: 80 },
  { id: 'b-005', client: 'Brian Cho', barber: 'marcus', service: 'The Full Package', date: '2025-04-05', time: '1:00 PM', status: 'pending', amount: 80 },
  { id: 'b-006', client: 'Janelle Moore', barber: 'sofia', service: 'Locs', date: '2025-04-05', time: '2:30 PM', status: 'confirmed', amount: 65 },
  { id: 'b-007', client: 'Greg Holt', barber: 'darnell', service: 'Beard Design', date: '2025-04-06', time: '9:00 AM', status: 'confirmed', amount: 30 },
  { id: 'b-008', client: 'Sam Park', barber: 'tommy', service: 'Two-Block Cut', date: '2025-04-06', time: '10:00 AM', status: 'pending', amount: 45 },
];

export const CRM_CLIENTS = [
  { id: 'c-001', name: 'Tyler Scott', phone: '301-555-0210', email: 'tyler@email.com', visits: 24, ltv: 860, lastVisit: '2025-03-30', barber: 'marcus', loyaltyPoints: 240, tags: ['VIP', 'Fade'] },
  { id: 'c-002', name: 'Brian Cho', phone: '301-555-0318', email: 'brian@email.com', visits: 18, ltv: 1120, lastVisit: '2025-03-28', barber: 'marcus', loyaltyPoints: 320, tags: ['VIP', 'Full Package'] },
  { id: 'c-003', name: 'Rachel Ngo', phone: '301-555-0421', email: 'rachel@email.com', visits: 12, ltv: 620, lastVisit: '2025-03-25', barber: 'sofia', loyaltyPoints: 180, tags: ['Color'] },
  { id: 'c-004', name: 'Devon Pierce', phone: '301-555-0523', email: 'devon@email.com', visits: 31, ltv: 1240, lastVisit: '2025-04-01', barber: 'darnell', loyaltyPoints: 410, tags: ['VIP', 'Regular'] },
  { id: 'c-005', name: 'Nadia Williams', phone: '301-555-0612', email: 'nadia@email.com', visits: 8, ltv: 480, lastVisit: '2025-03-20', barber: 'tommy', loyaltyPoints: 120, tags: ['New'] },
  { id: 'c-006', name: 'Janelle Moore', phone: '301-555-0714', email: 'janelle@email.com', visits: 15, ltv: 750, lastVisit: '2025-03-29', barber: 'sofia', loyaltyPoints: 200, tags: ['Locs'] },
];

export const ANALYTICS = {
  revenue: {
    today: 1240,
    week: 6840,
    month: 28400,
    year: 312000,
    trend: +12.4,
  },
  bookings: {
    today: 14,
    week: 87,
    month: 342,
    trend: +8.2,
  },
  newClients: {
    month: 28,
    trend: +15.1,
  },
  retention: 78,
  avgTicket: 52,
  topService: 'Skin Fade',
  topBarber: 'marcus',
  monthlyData: [
    { month: 'Oct', revenue: 24200, bookings: 298 },
    { month: 'Nov', revenue: 25800, bookings: 315 },
    { month: 'Dec', revenue: 22100, bookings: 271 },
    { month: 'Jan', revenue: 23400, bookings: 287 },
    { month: 'Feb', revenue: 26900, bookings: 328 },
    { month: 'Mar', revenue: 28400, bookings: 342 },
  ],
};

export const LOYALTY_TIERS = [
  { name: 'Bronze', min: 0, max: 149, color: '#cd7f32', perks: ['Birthday discount 10%', 'Priority booking'] },
  { name: 'Silver', min: 150, max: 299, color: '#a8a9ad', perks: ['10% off all services', 'Free beard trim on 5th visit', 'Priority booking'] },
  { name: 'Gold', min: 300, max: 499, color: '#C4A265', perks: ['15% off all services', 'Free service on birthday', 'VIP queue priority', 'Monthly exclusive'] },
  { name: 'Platinum', min: 500, max: Infinity, color: '#e8e8e8', perks: ['20% off all services', 'Free cut every 10th visit', 'Personal barber on-call', 'Exclusive events'] },
];
