import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_URL, STUDIO_CONTACT } from '../constants/studioContact';

export default function SEO({
  title = 'HUNAR Creative Studio — Bespoke Art, Branding & Digital Production',
  description = 'HUNAR is a premier creative studio in Mumbai offering bespoke art commissions, brand identity design, custom web development, murals, and creative digital products.',
  canonicalUrl,
  schema,
  ogType = 'website',
  ogImage = '/og-image.jpg',
  noindex = false,
}) {
  const siteUrl = SITE_URL;
  const normalizedCanonical = canonicalUrl ? (canonicalUrl.startsWith('/') ? canonicalUrl : `/${canonicalUrl}`) : null;
  const fullCanonical = normalizedCanonical
    ? `${siteUrl}${normalizedCanonical}`
    : (typeof window !== 'undefined' ? `${siteUrl}${window.location.pathname}` : `${siteUrl}/`);
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`;

  const verifiedSameAs = [
    import.meta.env.VITE_INSTAGRAM_URL,
    import.meta.env.VITE_LINKEDIN_URL,
  ].filter(Boolean);

  const defaultOrgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: STUDIO_CONTACT.studioName,
    url: siteUrl,
    logo: `${siteUrl}/favicon.svg`,
    telephone: STUDIO_CONTACT.phoneDisplay,
    email: STUDIO_CONTACT.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: STUDIO_CONTACT.city,
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'City', name: 'Mumbai' },
      { '@type': 'AdministrativeArea', name: 'Maharashtra' },
      { '@type': 'Country', name: 'India' },
    ],
    description:
      'Creative studio in Mumbai offering branding, commercial glass painting, architectural wall murals, bespoke fine art commissions, and MERN website development.',
    ...(verifiedSameAs.length > 0 ? { sameAs: verifiedSameAs } : {}),
  };

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'} />
      {!noindex && <link rel="canonical" href={fullCanonical} />}

      {/* Open Graph / Facebook */}
      <meta property="og:site_name" content="HUNAR Creative Studio" />
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:image" content={fullOgImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullOgImage} />

      {/* Structured Data */}
      {!noindex && (
        <script type="application/ld+json">
          {JSON.stringify(schema || defaultOrgSchema)}
        </script>
      )}
    </Helmet>
  );
}
