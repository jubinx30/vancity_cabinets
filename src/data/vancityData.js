export const BRAND_INFO = {
  name: 'Vancity Home',
  legalName: 'Vancity Cabinets',
  tagline: 'Custom cabinets. A more organized home.',
  motto: 'Design • Build • Enjoy',
  website: 'https://vancitycabinets.com',
  phone: '+1 (604) 808-2614',
  email: 'info@vancitycabinets.com',
  address: '108 8310 130 St, Surrey, BC V3W 8J9',
  serviceAreas: [
    'Surrey',
    'Metro Vancouver',
    'Burnaby',
    'Coquitlam',
    'Richmond',
    'North Vancouver',
    'Langley',
  ],
};

export const CABINET_FINISHES = [
  {
    id: 'natural-oak',
    name: 'Natural Oak',
    swatch: 'linear-gradient(135deg, #d7b285 0%, #b58958 100%)',
    solidColor: '#c39766',
    image: '/images/kitchen-oak.jpg',
    filterStyle: 'none',
    description: 'Warm rift-cut white oak with matte clearcoat',
  },
  {
    id: 'soft-white',
    name: 'Soft White',
    swatch: '#f1eee8',
    solidColor: '#f1eee8',
    image: '/images/kitchen-oak.jpg',
    filterStyle: 'saturate(0.18) brightness(1.14) contrast(0.96)',
    description: 'Crisp painted lacquer in warm gallery white',
  },
  {
    id: 'forest',
    name: 'Forest',
    swatch: '#2d3b32',
    solidColor: '#2d3b32',
    image: '/images/kitchen-forest.jpg',
    filterStyle: 'none',
    description: 'Signature deep sage-forest satin finish',
  },
  {
    id: 'warm-taupe',
    name: 'Warm Taupe',
    swatch: '#9c9388',
    solidColor: '#9c9388',
    image: '/images/kitchen-forest.jpg',
    filterStyle: 'saturate(0.35) sepia(0.22) brightness(1.06)',
    description: 'Neutral cashmere taupe with soft matte sheen',
  },
];

export const COUNTERTOP_OPTIONS = [
  {
    id: 'calacatta-quartz',
    name: 'Calacatta Quartz',
    pricePerSqFt: 115,
    swatchBg: 'linear-gradient(135deg, #f7f6f3 0%, #e4e0d8 50%, #f5f4f0 100%)',
  },
  {
    id: 'carrara-marble',
    name: 'Carrara Mist Quartz',
    pricePerSqFt: 105,
    swatchBg: 'linear-gradient(135deg, #ececee 0%, #d4d7dc 60%, #f3f3f4 100%)',
  },
  {
    id: 'charcoal-soapstone',
    name: 'Charcoal Soapstone',
    pricePerSqFt: 125,
    swatchBg: 'linear-gradient(135deg, #434745 0%, #2a2d2c 100%)',
  },
  {
    id: 'butcher-block',
    name: 'White Oak Butcher Block',
    pricePerSqFt: 90,
    swatchBg: 'linear-gradient(135deg, #d8b589 0%, #b78d5c 100%)',
  },
];

export const TIMELINE_STEPS = [
  {
    id: 'consultation',
    title: 'Consultation complete',
    date: 'Apr 28',
    status: 'done',
    note: 'Initial kitchen layout, storage goals, and finish preferences reviewed with your Surrey design specialist.',
  },
  {
    id: 'measurements',
    title: 'Measurements scheduled',
    date: 'Apr 30',
    status: 'current',
    note: 'Laser site measurement at your home between 10:00 AM – 11:30 AM. Please clear countertop edges.',
  },
  {
    id: 'approval',
    title: 'Design approval',
    date: 'Est. May 5',
    status: 'upcoming',
    note: 'Review 3D elevations, soft-close hardware spec, and final cabinet finish samples.',
  },
  {
    id: 'materials',
    title: 'Materials ordered',
    date: 'Est. May 9',
    status: 'upcoming',
    note: 'Custom box construction, doors, and Calacatta Quartz slab fabrication begin in our BC shop.',
  },
  {
    id: 'installation',
    title: 'Installation day',
    date: 'Est. May 26',
    status: 'upcoming',
    note: 'White-glove delivery and precision installation by Vancity Cabinets technicians.',
  },
];

export const ESTIMATE_CATEGORIES = [
  {
    id: 'cabinets',
    title: 'Kitchen cabinets',
    thumbType: 'cabinets',
    options: [
      { label: 'Compact Kitchen (10–15 lin. ft)', price: 6800 },
      { label: 'Standard Kitchen (16–22 lin. ft)', price: 11200 },
      { label: 'Large Chef Kitchen + Island (23+ lin. ft)', price: 16500 },
      { label: 'Cabinet Refacing & Painting', price: 4600 },
    ],
  },
  {
    id: 'countertops',
    title: 'Countertops',
    thumbType: 'countertops',
    options: [
      { label: 'Calacatta Quartz (35–45 sq. ft)', price: 4200 },
      { label: 'Calacatta Quartz + Waterfall Island', price: 5800 },
      { label: 'Carrara Mist Quartz', price: 3800 },
      { label: 'Keep existing countertops', price: 0 },
    ],
  },
  {
    id: 'hardware',
    title: 'Hardware & accessories',
    thumbType: 'hardware',
    options: [
      { label: 'Matte Black Pulls + Soft-Close Hinges', price: 950 },
      { label: 'Brushed Brass Pulls + Pull-Out Pantry', price: 1650 },
      { label: 'Full Organizer Pack (Spice, Trash, Corner)', price: 2200 },
    ],
  },
  {
    id: 'installation',
    title: 'Installation',
    thumbType: 'installation',
    options: [
      { label: 'Standard Delivery & Precision Install', price: 2100 },
      { label: 'Full Install + Old Cabinet Removal', price: 2950 },
      { label: 'Supply Only (Pickup in Surrey)', price: 0 },
    ],
  },
];

export const CARE_CHECKLIST = [
  {
    id: 'wipe',
    text: 'Wipe with a soft damp cloth',
    detail: 'Use warm water and dry immediately along the wood grain.',
  },
  {
    id: 'cleaners',
    text: 'Avoid abrasive cleaners',
    detail: 'Skip bleach, ammonia, and scouring pads to preserve the matte finish.',
  },
  {
    id: 'hinges',
    text: 'Check hinges every 6 months',
    detail: 'Ensure soft-close European hinges stay aligned for effortless closing.',
  },
];

export const EXPLORE_CATALOG = [
  {
    id: 'kitchen-cabinets',
    title: 'Custom Kitchen Cabinets',
    subtitle: 'Solid wood & modern slab or shaker doors with soft-close hardware',
    tag: 'Most Popular',
    image: '/images/kitchen-oak.jpg',
  },
  {
    id: 'bathroom-vanities',
    title: 'Bathroom Cabinets & Vanities',
    subtitle: 'Moisture-resistant custom vanities tailored to maximize storage',
    tag: 'Custom Fit',
    image: '/images/kitchen-forest.jpg',
  },
  {
    id: 'refacing',
    title: 'Cabinet Refacing & Painting',
    subtitle: 'Transform existing boxes with factory-grade finishes & new doors',
    tag: 'Eco-Smart',
    image: '/images/cabinet-care.jpg',
  },
  {
    id: 'countertops-mouldings',
    title: 'Countertops, Doors & Mouldings',
    subtitle: 'Calacatta Quartz slabs, precision drawer boxes & crown mouldings',
    tag: 'Showroom',
    image: '/images/kitchen-forest.jpg',
  },
];
