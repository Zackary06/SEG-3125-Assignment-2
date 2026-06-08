export const business = {
  name: 'Fernwood Hair Co.',
  type: 'Hair salon — unisex, by appointment',
  tagline: 'Modern cuts, natural-looking colour and healthy-hair treatments in the heart of Ottawa.',
  phone: '(613) 555-0142',
  email: 'hello@fernwoodhair.ca',
  address: '245 Dalhousie Street, Ottawa, ON K1N 7C4',
  designer: 'Zackary Hamwi',
}

// Opening hours (Monday is closed).
export const hours = [
  { day: 'Monday', open: 'Closed' },
  { day: 'Tuesday', open: '9:00 AM – 7:00 PM' },
  { day: 'Wednesday', open: '9:00 AM – 7:00 PM' },
  { day: 'Thursday', open: '9:00 AM – 7:00 PM' },
  { day: 'Friday', open: '9:00 AM – 7:00 PM' },
  { day: 'Saturday', open: '9:00 AM – 5:00 PM' },
  { day: 'Sunday', open: '10:00 AM – 4:00 PM' },
]

export const walkInPolicy =
  'Walk-ins are welcome whenever a stylist is free, but appointments are recommended — especially on evenings and weekends. Booking online guarantees your spot.'

// Service categories used by the filter on the Services page.
export const categories = ['Haircuts', 'Colour', 'Treatments']

// Each service has a stable id used by the booking flow.
export const services = [
  // Haircuts
  { id: 'wcut', category: 'Haircuts', name: "Women's Cut & Style", duration: 60, price: 65,
    desc: 'A consultation, shampoo, precision cut and finished blow-dry style.' },
  { id: 'mcut', category: 'Haircuts', name: "Men's Cut", duration: 30, price: 35,
    desc: 'Classic or modern cut with a clean finish.' },
  { id: 'kcut', category: 'Haircuts', name: "Kids' Cut (under 12)", duration: 30, price: 25,
    desc: 'A relaxed, patient cut for younger clients.' },
  { id: 'blow', category: 'Haircuts', name: 'Blow-Dry & Style', duration: 45, price: 45,
    desc: 'Wash and a polished blow-dry for any occasion.' },

  // Colour
  { id: 'balayage', category: 'Colour', name: 'Balayage', duration: 150, price: 180,
    desc: 'Hand-painted, sun-kissed dimension with a soft grow-out.' },
  { id: 'fullcolour', category: 'Colour', name: 'Full Colour', duration: 120, price: 130,
    desc: 'All-over permanent colour from roots to ends.' },
  { id: 'roots', category: 'Colour', name: 'Root Touch-Up', duration: 90, price: 85,
    desc: 'Refresh your regrowth and keep your colour seamless.' },
  { id: 'highlights', category: 'Colour', name: 'Highlights', duration: 120, price: 150,
    desc: 'Foil highlights for brightness and contrast.' },

  // Treatments
  { id: 'deepcond', category: 'Treatments', name: 'Deep Conditioning', duration: 30, price: 40,
    desc: 'An intensive mask to restore softness and shine.' },
  { id: 'keratin', category: 'Treatments', name: 'Keratin Smoothing', duration: 120, price: 200,
    desc: 'Reduce frizz and smooth the hair for weeks.' },
  { id: 'scalp', category: 'Treatments', name: 'Scalp Treatment', duration: 30, price: 35,
    desc: 'A soothing treatment for a healthy, balanced scalp.' },
]

// Fixed time slots offered each day. A couple are marked unavailable so the
// picker feels realistic (still all client-side / simulated).
export const timeSlots = [
  { time: '9:00 AM', available: true },
  { time: '10:00 AM', available: true },
  { time: '11:00 AM', available: false },
  { time: '12:00 PM', available: true },
  { time: '1:00 PM', available: true },
  { time: '2:00 PM', available: true },
  { time: '3:00 PM', available: false },
  { time: '4:00 PM', available: true },
  { time: '5:00 PM', available: true },
  { time: '6:00 PM', available: true },
]

// Helper: format a minutes value like 150 -> "2 h 30 min".
export function formatDuration(min) {
  const h = Math.floor(min / 60)
  const m = min % 60
  if (h && m) return `${h} h ${m} min`
  if (h) return `${h} h`
  return `${m} min`
}
