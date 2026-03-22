import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, addDays, addWeeks, addMonths } from 'date-fns'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(dateString) {
  if (!dateString) return '—'
  return format(new Date(dateString), 'dd MMM yyyy')
}

export function formatPhone(phone) {
  if (!phone) return ''
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.startsWith('91') && cleaned.length === 12) {
    return `+91 ${cleaned.slice(2, 7)} ${cleaned.slice(7)}`
  }
  return phone
}

export function formatPhoneForSupabase(phone) {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.startsWith('91')) return `+${cleaned}`
  if (cleaned.length === 10) return `+91${cleaned}`
  return `+${cleaned}`
}

export function getNextDeliveryDate(frequency, fromDate = new Date()) {
  switch (frequency) {
    case 'weekly':
      return addWeeks(fromDate, 1)
    case 'biweekly':
      return addWeeks(fromDate, 2)
    case 'monthly':
      return addMonths(fromDate, 1)
    default:
      return addWeeks(fromDate, 1)
  }
}

export function getFrequencyLabel(frequency) {
  const labels = {
    weekly: 'Weekly (1 week · 2 deliveries)',
    biweekly: 'Bi-Weekly (2 weeks · 4 deliveries)',
    monthly: 'Monthly (4 weeks · 8 deliveries)',
  }
  return labels[frequency] || frequency
}

export function getFrequencyShortLabel(frequency) {
  const labels = {
    weekly: 'Weekly',
    biweekly: 'Bi-Weekly',
    monthly: 'Monthly',
  }
  return labels[frequency] || frequency
}

export function getSizeLabel(size) {
  const labels = {
    small: 'Small (Serves 2)',
    medium: 'Medium (Serves 4)',
    large: 'Large (Serves 6+)',
  }
  return labels[size] || size || '—'
}

export function getFrequencyBillingLabel(frequency) {
  const labels = {
    weekly: '/week',
    biweekly: '/2 weeks',
    monthly: '/4 weeks',
  }
  return labels[frequency] || ''
}

export function getStatusColor(status) {
  const colors = {
    pending: 'text-yellow-400 bg-yellow-400/10',
    confirmed: 'text-blue-400 bg-blue-400/10',
    processing: 'text-blue-400 bg-blue-400/10',
    dispatched: 'text-purple-400 bg-purple-400/10',
    out_for_delivery: 'text-brand-red bg-brand-red/10',
    delivered: 'text-green-400 bg-green-400/10',
    cancelled: 'text-red-400 bg-red-400/10',
    active: 'text-green-400 bg-green-400/10',
    paused: 'text-yellow-400 bg-yellow-400/10',
  }
  return colors[status] || 'text-gray-400 bg-gray-400/10'
}

export function generateOrderNumber() {
  const prefix = 'MTL'
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 5).toUpperCase()
  return `${prefix}-${timestamp}-${random}`
}

// Weekly base prices per box type
export const BOX_WEEKLY_PRICES = {
  chicken: 650,
  'chicken-seafood': 850,
}

// Discount rates by frequency
export const FREQUENCY_DISCOUNTS = {
  weekly: 0,
  biweekly: 0.05,
  monthly: 0.10,
}

// Number of weeks per billing cycle
export const FREQUENCY_WEEKS = {
  weekly: 1,
  biweekly: 2,
  monthly: 4,
}

// Deliveries per week
export const DELIVERIES_PER_WEEK = 2

// Calculate total price for a billing cycle
export function getBoxPrice(boxId, frequency) {
  const weeklyPrice = BOX_WEEKLY_PRICES[boxId]
  if (!weeklyPrice) return null // custom box — no fixed price
  const discount = FREQUENCY_DISCOUNTS[frequency] || 0
  const weeks = FREQUENCY_WEEKS[frequency] || 1
  return Math.round(weeklyPrice * weeks * (1 - discount))
}

// Calculate the effective weekly price (for display)
export function getBoxWeeklyPrice(boxId, frequency) {
  const weeklyPrice = BOX_WEEKLY_PRICES[boxId]
  if (!weeklyPrice) return null
  const discount = FREQUENCY_DISCOUNTS[frequency] || 0
  return Math.round(weeklyPrice * (1 - discount))
}

export const DELIVERY_FEE = 0
export const FREE_DELIVERY_THRESHOLD = 0

export function calculateDeliveryFee(amount) {
  return 0
}

export const BOX_TYPES = [
  {
    id: 'chicken',
    slug: 'chicken-box',
    name: 'Chicken Box',
    label: 'Box A',
    description: 'Premium chicken cuts curated for your weekly meals',
    icon: '🍗',
    proteinTypes: ['chicken'],
    isCustom: false,
    popular: false,
    color: 'from-amber-900/30 to-amber-900/10',
    features: [
      'Chicken Breast (500g)',
      'Chicken Thighs (500g)',
      'Chicken Drumsticks (500g)',
      'Chicken Wings (500g)',
      'Chicken Keema (500g)',
    ],
    prefilledItems: [
      { variantId: 'p1-0', productName: 'Chicken Breast', variantName: '500g', price: 249, quantity: 1 },
      { variantId: 'p2-0', productName: 'Chicken Thighs', variantName: '500g', price: 219, quantity: 1 },
      { variantId: 'p3-0', productName: 'Chicken Drumsticks', variantName: '500g', price: 189, quantity: 1 },
      { variantId: 'p4-0', productName: 'Chicken Wings', variantName: '500g', price: 199, quantity: 1 },
      { variantId: 'p5-0', productName: 'Chicken Keema', variantName: '500g', price: 229, quantity: 1 },
    ],
  },
  {
    id: 'chicken-seafood',
    slug: 'chicken-seafood-box',
    name: 'Chicken + Seafood',
    label: 'Box B',
    description: 'Best of chicken and ocean-fresh seafood in one box',
    icon: '🍗🦐',
    proteinTypes: ['chicken', 'seafood'],
    isCustom: false,
    popular: true,
    color: 'from-cyan-900/30 to-cyan-900/10',
    features: [
      'Chicken Breast (500g)',
      'Chicken Thighs (500g)',
      'Tiger Prawns (250g)',
      'Salmon Fillet (200g)',
      'Surmai Steaks (500g)',
    ],
    prefilledItems: [
      { variantId: 'p1-0', productName: 'Chicken Breast', variantName: '500g', price: 249, quantity: 1 },
      { variantId: 'p2-0', productName: 'Chicken Thighs', variantName: '500g', price: 219, quantity: 1 },
      { variantId: 'p10-0', productName: 'Tiger Prawns (Cleaned)', variantName: '250g', price: 399, quantity: 1 },
      { variantId: 'p11-0', productName: 'Atlantic Salmon Fillet', variantName: '200g (2 fillets)', price: 599, quantity: 1 },
      { variantId: 'p12-0', productName: 'Surmai (Seer Fish) Steaks', variantName: '500g', price: 499, quantity: 1 },
    ],
  },
  {
    id: 'custom',
    slug: 'custom-box',
    name: 'Customize Your Own',
    label: 'Box C',
    description: 'Handpick every cut — your box, your rules',
    icon: '✨',
    proteinTypes: ['chicken', 'mutton', 'seafood'],
    isCustom: true,
    popular: false,
    color: 'from-brand-red/20 to-brand-red/5',
    features: [
      'Choose from 12+ premium cuts',
      'Mix chicken, mutton & seafood',
      'Set your own quantities',
      'Full control over your box',
    ],
  },
]

export const PRODUCTS_DATA = [
  // Chicken
  {
    id: 'p1',
    name: 'Chicken Breast',
    slug: 'chicken-breast',
    description: 'Lean, boneless chicken breast — perfect for grilling, pan-frying or butter chicken.',
    proteinType: 'chicken',
    cutType: 'breast',
    isBoneless: true,
    cookTips: 'Marinate for 30 mins. Grill at high heat 5-6 min per side. Rest before slicing.',
    badges: ['no-hormones', 'farm-to-fork'],
    variants: [
      { name: '500g', weightGrams: 500, price: 249 },
      { name: '1kg', weightGrams: 1000, price: 469 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&q=80',
  },
  {
    id: 'p2',
    name: 'Chicken Thighs',
    slug: 'chicken-thighs',
    description: 'Juicy bone-in thighs with rich flavour — ideal for curries and slow cooking.',
    proteinType: 'chicken',
    cutType: 'thighs',
    isBoneless: false,
    cookTips: 'Slow cook in curry or bake at 200°C for 35 mins for crispy skin.',
    badges: ['no-hormones', 'farm-to-fork'],
    variants: [
      { name: '500g', weightGrams: 500, price: 219 },
      { name: '1kg', weightGrams: 1000, price: 409 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600&q=80',
  },
  {
    id: 'p3',
    name: 'Chicken Drumsticks',
    slug: 'chicken-drumsticks',
    description: 'Classic drumsticks, perfect for tandoor, BBQ or a hearty curry.',
    proteinType: 'chicken',
    cutType: 'drumsticks',
    isBoneless: false,
    cookTips: 'Score the skin before marinating. Grill or bake at 190°C for 30 mins.',
    badges: ['no-hormones'],
    variants: [
      { name: '500g', weightGrams: 500, price: 189 },
      { name: '1kg', weightGrams: 1000, price: 349 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=600&q=80',
  },
  {
    id: 'p4',
    name: 'Chicken Wings',
    slug: 'chicken-wings',
    description: 'Crispy, flavour-packed wings — your Friday night sorted.',
    proteinType: 'chicken',
    cutType: 'wings',
    isBoneless: false,
    cookTips: 'Bake at 220°C for 40 mins flipping once, or air-fry at 200°C for 25 mins.',
    badges: ['no-hormones'],
    variants: [
      { name: '500g', weightGrams: 500, price: 199 },
      { name: '1kg', weightGrams: 1000, price: 379 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=600&q=80',
  },
  {
    id: 'p5',
    name: 'Chicken Keema',
    slug: 'chicken-keema',
    description: 'Freshly minced chicken — ready for keema curry, kebabs or pasta.',
    proteinType: 'chicken',
    cutType: 'keema',
    isBoneless: true,
    cookTips: 'Cook on high heat breaking lumps. Add spices and cook till dry for best kebabs.',
    badges: ['no-hormones', 'hygienically-packed'],
    variants: [
      { name: '500g', weightGrams: 500, price: 229 },
      { name: '1kg', weightGrams: 1000, price: 439 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80',
  },
  // Mutton
  {
    id: 'p6',
    name: 'Mutton Leg Pieces',
    slug: 'mutton-leg',
    description: 'Premium leg cuts with the perfect fat-to-meat ratio for rich curries.',
    proteinType: 'mutton',
    cutType: 'leg',
    isBoneless: false,
    cookTips: 'Pressure cook for 3 whistles or slow cook for 1 hour for fall-off-the-bone tenderness.',
    badges: ['farm-to-fork', 'no-hormones'],
    variants: [
      { name: '500g', weightGrams: 500, price: 599 },
      { name: '1kg', weightGrams: 1000, price: 1149 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1602253057119-44d745d9b860?w=600&q=80',
  },
  {
    id: 'p7',
    name: 'Mutton Shoulder Cuts',
    slug: 'mutton-shoulder',
    description: 'Well-marbled shoulder cuts — melt-in-your-mouth texture for biryanis.',
    proteinType: 'mutton',
    cutType: 'shoulder',
    isBoneless: false,
    cookTips: 'Best for biryani and rogan josh. Marinate overnight for maximum flavour.',
    badges: ['farm-to-fork'],
    variants: [
      { name: '500g', weightGrams: 500, price: 569 },
      { name: '1kg', weightGrams: 1000, price: 1099 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&q=80',
  },
  {
    id: 'p8',
    name: 'Mutton Chops',
    slug: 'mutton-chops',
    description: 'Thick, juicy rib chops — the crown jewel of any barbecue.',
    proteinType: 'mutton',
    cutType: 'chops',
    isBoneless: false,
    cookTips: 'Season generously. Grill 4-5 min per side on high heat. Rest 5 mins.',
    badges: ['farm-to-fork', 'no-hormones'],
    variants: [
      { name: '500g', weightGrams: 500, price: 649 },
      { name: '1kg', weightGrams: 1000, price: 1249 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',
  },
  {
    id: 'p9',
    name: 'Mutton Keema',
    slug: 'mutton-keema',
    description: 'Freshly ground mutton — rich, aromatic and ready to transform any dish.',
    proteinType: 'mutton',
    cutType: 'keema',
    isBoneless: true,
    cookTips: 'Cook on medium heat with whole spices first, add keema and brown well.',
    badges: ['hygienically-packed'],
    variants: [
      { name: '500g', weightGrams: 500, price: 579 },
      { name: '1kg', weightGrams: 1000, price: 1099 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80',
  },
  // Seafood
  {
    id: 'p10',
    name: 'Tiger Prawns (Cleaned)',
    slug: 'tiger-prawns-cleaned',
    description: 'Deveined, shell-removed tiger prawns — restaurant quality at home.',
    proteinType: 'seafood',
    cutType: 'prawns',
    isBoneless: true,
    cookTips: 'Cook quickly — 2-3 min per side max. Overcooking makes them rubbery.',
    badges: ['cold-chain', 'hygienically-packed'],
    variants: [
      { name: '250g', weightGrams: 250, price: 399 },
      { name: '500g', weightGrams: 500, price: 749 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600&q=80',
  },
  {
    id: 'p11',
    name: 'Atlantic Salmon Fillet',
    slug: 'salmon-fillet',
    description: 'Norwegian Atlantic salmon fillets — rich in Omega-3, perfectly portioned.',
    proteinType: 'seafood',
    cutType: 'fillet',
    isBoneless: true,
    cookTips: 'Pan-sear skin-side down for 4 min, flip and cook 2 more min. Finish with butter.',
    badges: ['cold-chain', 'no-hormones'],
    variants: [
      { name: '200g (2 fillets)', weightGrams: 200, price: 599 },
      { name: '400g (4 fillets)', weightGrams: 400, price: 1149 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=80',
  },
  {
    id: 'p12',
    name: 'Surmai (Seer Fish) Steaks',
    slug: 'surmai-steaks',
    description: 'King fish steaks — firm, meaty and perfect for coastal curries.',
    proteinType: 'seafood',
    cutType: 'steaks',
    isBoneless: false,
    cookTips: 'Marinate in turmeric & salt for 15 min. Shallow fry or make a Goan curry.',
    badges: ['cold-chain', 'farm-to-fork'],
    variants: [
      { name: '500g', weightGrams: 500, price: 499 },
      { name: '1kg', weightGrams: 1000, price: 949 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80',
  },
]
