/**
 * Centralized HUNAR Creative Studio site URL, contact, WhatsApp, Instagram, and Mumbai address info.
 */
export const DEFAULT_SITE_URL = 'https://hunar-omega.vercel.app';

export const SITE_URL = (
  import.meta.env.VITE_SITE_URL ||
  (typeof window !== 'undefined' ? window.location.origin : DEFAULT_SITE_URL)
).replace(/\/+$/, '');

export const STUDIO_CONTACT = {
  studioName: 'HUNAR Creative Studio',
  city: 'Mumbai',
  locationShort: 'Mumbai, India',
  locationFull: 'Mumbai Creative Atelier, Maharashtra, India',
  heroCoordinates: "MUMBAI ATELIER · 19°04'N 72°52'E",
  email: 'inquiries@hunarstudio.com',
  phoneDisplay: '+91 9867154732',
  phoneHref: 'tel:+919867154732',
  whatsappUrl: 'https://wa.me/919867154732',
  whatsappChatUrl:
    'https://wa.me/919867154732?text=Hello%20HUNAR%20Creative%20Studio%2C%20I%20would%20like%20to%20discuss%20a%20project.',
  instagramHandle: '@your_hunar_studio',
  instagramUrl: 'https://www.instagram.com/your_hunar_studio/',
};

export function buildServiceSchema({ serviceType, description }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType,
    provider: {
      '@type': 'Organization',
      name: STUDIO_CONTACT.studioName,
      url: SITE_URL,
    },
    areaServed: [
      { '@type': 'City', name: 'Mumbai' },
      { '@type': 'AdministrativeArea', name: 'Maharashtra' },
      { '@type': 'Country', name: 'India' },
      'Worldwide',
    ],
    description,
  };
}
