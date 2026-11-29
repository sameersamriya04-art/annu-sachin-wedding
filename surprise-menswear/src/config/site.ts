/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG — the single place to edit business details.
 *  Anything marked `confirmed: false` is shown with a "demo / to be confirmed"
 *  label on the site. Flip it to `true` once the owner has approved the value.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const SITE = {
  brand: 'SURPRISE',
  presentation: "SURPRISE — THE MEN'S EDIT",
  businessName: 'SURPRISE THE MENS WEAR',
  businessNameTitle: 'Surprise The Mens Wear',

  /** This build is a concept demo, not an owner-approved website. */
  isConceptDemo: true,

  address: {
    // Spelling kept exactly as provided ("Godara Collage") — confirm with the owner.
    lines: ['Godara Collage, 102, Main Road', 'H Block, Sri Ganganagar', 'Rajasthan 335001, India'],
    oneLine: 'Godara Collage, 102, Main Road, H Block, Sri Ganganagar, Rajasthan 335001, India',
    mapsQuery: 'Surprise The Mens Wear, H Block, Sri Ganganagar, Rajasthan 335001',
  },

  phone: {
    display: '+91 96100 66999',
    tel: '+919610066999',
    /** Google-listed number, used as a provisional demo contact only. */
    confirmed: false,
    // Another directory lists +91 98281 24194 — confirm the correct number with the owner.
  },

  whatsapp: {
    /** Country code + number, digits only. */
    number: '919610066999',
    message:
      'Hello! I am interested in exploring the collection at Surprise The Mens Wear. Please share more details.',
    confirmed: false,
  },

  /**
   * Opening hours are NOT shown: directory listings disagree.
   * Once confirmed, fill this in (e.g. 'Mon–Sun · 9:00 AM – 9:00 PM') and it will appear.
   */
  hours: null as string | null,

  /** Social links: leave '' until the owner shares the real profile URLs. */
  social: {
    instagram: '',
    facebook: '',
  },
} as const;

/* ── Derived links (no need to edit) ─────────────────────────────────────── */

export const waLink = (message: string = SITE.whatsapp.message) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const telLink = `tel:${SITE.phone.tel}`;

const q = encodeURIComponent(SITE.address.mapsQuery);
export const mapsEmbed = `https://www.google.com/maps?q=${q}&z=16&output=embed`;
export const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${q}`;

export const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'New Arrivals', href: '#new-arrivals' },
  { label: 'Shop', href: '#shop' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;
