import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import Breadcrumbs from '../../components/Breadcrumbs';
import { buildServiceSchema } from '../../constants/studioContact';
import EnquiryForm from '../../components/EnquiryForm';
import ProjectGallery from '../../components/ProjectGallery';
import { SUB_SERVICES } from '../../data/servicesCatalogue';
import { ArrowUpRight } from 'lucide-react';
import { getImageSize } from '../../data/imageDimensions';

const SUB_KEYS = [
  'commercial-glass-painting',
  'theatrical-stage-design',
  'wall-murals',
  'resin-sculptural-installations',
  'event-tattoos-face-painting',
  'office-art-installations',
  'interior-art-styling',
  'branded-wall-art',
  'event-backdrops-live-art',
  'corporate-art-gifting',
];

const GALLERY = [
  {
    url: '/portfolio/murals/staircase-monstera-botanical-mural.webp',
    caption: 'Botanical Ascent Staircase Mural (16ft × 20ft)',
    tag: 'Interior Mural',
    alt: 'Interior wall mural painting of tropical monstera leaves and warm terracotta shapes along a wooden staircase'
  },
  {
    url: '/portfolio/glass-painting/lord-ganesha-entrance-glass-painting.webp',
    caption: 'Auspicious Welcome: Lord Ganesha Festive Glass Art',
    tag: 'Glass Painting',
    alt: 'Intricate white glass painting of Lord Ganesha with floral garland on glass entrance door'
  },
  {
    url: '/portfolio/stage-design/sir-jj-applied-art-winged-stage-finished.webp',
    caption: 'Sir J.J. Applied Art 88th Annual Exhibition Sculptural Stage (40ft × 20ft)',
    tag: 'Stage Set',
    alt: 'Monumental architectural stage design with sculpted angel wings and fluted arches at Sir JJ Institute of Applied Art'
  },
  {
    url: '/portfolio/face-body-art/corporate-event-peacock-tattoo-showcase.webp',
    caption: 'Royal Peacock: Live Temporary Body Art for Corporate Gala',
    tag: 'Body Art',
    alt: 'Intricate peacock temporary tattoo painted on woman arm with glitter accents at gala event'
  },
  {
    url: '/portfolio/glass-painting/cafe-bistro-reindeer-night-window.webp',
    caption: 'The Bistro: Evening Reindeer Storefront Window Art',
    tag: 'Storefront Glass',
    alt: 'Illuminated night view of hand-painted reindeer and winter scenery on cafe window'
  },
  {
    url: '/portfolio/murals/rural-village-landscape-panoramic-mural.webp',
    caption: 'Echoes of the Countryside Panoramic Boundary Mural (30ft × 8ft)',
    tag: 'Exterior Mural',
    alt: 'Panoramic outdoor wall mural of rural village cottages, green hills, and palm trees on a concrete boundary wall'
  },
  {
    url: '/portfolio/installations/independence-day-76th-mixed-media-installation.webp',
    caption: '76th Swatantrya Din Assemblage Art Installation',
    tag: 'Installation',
    alt: '3D commemorative art installation for India 76th Independence Day with Ashoka pillar sculpture and newspaper collage'
  },
];

export default function MuralsService() {
  const serviceSchema = buildServiceSchema({
    serviceType: 'Murals, Interior Art & Commercial Projects',
    description: 'Artwork and creative installations designed for physical spaces, hospitality environments, corporate offices and cultural events.',
  });

  const subServiceItems = SUB_KEYS.map((k) => SUB_SERVICES[k]).filter(Boolean);

  return (
    <>
      <SEO
        title="Wall Murals, Glass Painting & Commercial Art Mumbai | HUNAR"
        description="Hand-painted architectural wall murals, commercial storefront glass painting, restaurant art, and theatrical stage sets in Mumbai by HUNAR Creative Studio."
        canonicalUrl="/services/murals-commercial-art"
        schema={serviceSchema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs
          items={[
            { label: 'Services', href: '/services' },
            { label: 'Murals, Interior Art & Commercial Projects' },
          ]}
        />
      </div>

      <section className="pt-10 pb-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="editorial-eyebrow">Service Division 06</span>
              <h1 className="mt-3 font-serif text-3xl sm:text-5xl lg:text-6xl text-emerald font-normal leading-[1.15]">
                Murals, Interior Art & Commercial Projects
              </h1>
              <p className="mt-6 text-base sm:text-lg text-charcoal/80 leading-relaxed font-light max-w-2xl">
                For homeowners, cafes, restaurants, offices, retail storefronts, and interior designers across Mumbai. Hand-painted wall murals, commercial glass painting, and bespoke theatrical stage installations crafted for enduring spatial impact.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#offerings"
                  className="px-6 py-3 bg-emerald hover:bg-emerald-dark text-cream text-xs uppercase tracking-widest font-semibold rounded transition shadow-sm hover:shadow-emerald inline-flex items-center gap-2"
                >
                  View Spatial Disciplines
                  <ArrowUpRight className="w-3.5 h-3.5 text-beige" />
                </a>
                <a
                  href="#inquiry"
                  className="px-6 py-3 border border-charcoal/30 hover:border-emerald text-charcoal hover:text-emerald text-xs uppercase tracking-widest font-semibold rounded transition"
                >
                  Commission Site Survey
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded overflow-hidden shadow-card border border-beige aspect-[4/3] bg-cream-dark">
                <img
                  src="/portfolio/murals/staircase-monstera-botanical-mural.webp"
                  alt="Interior wall mural painting of tropical monstera leaves along a wooden staircase"
                  {...getImageSize('/portfolio/murals/staircase-monstera-botanical-mural.webp')}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offerings Directory */}
      <section id="offerings" className="py-20 bg-sage/15 border-y border-beige/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="editorial-eyebrow">Spatial Disciplines</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-emerald font-medium mt-2">
              Spaces Transformed by Hand
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-charcoal/70 font-light">
              From hand-painted interior murals to glass art, stage designs, and corporate installations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subServiceItems.map((sub) => (
              <article
                key={sub.slug}
                className="p-6 bg-white border border-beige/70 rounded shadow-card hover:border-emerald/70 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-[16/10] bg-cream-dark rounded overflow-hidden mb-4 border border-beige/40">
                    <img
                      src={sub.heroImage}
                      alt={sub.title}
                      {...getImageSize(sub.heroImage)}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="font-serif text-xl text-emerald font-medium group-hover:text-olive transition-colors">
                    {sub.title}
                  </h3>
                  <p className="mt-2 text-xs text-charcoal/70 leading-relaxed font-light">
                    {sub.summary}
                  </p>
                </div>
                <div className="mt-6 pt-3 border-t border-beige/40">
                  <Link
                    to={`/services/murals-commercial-art/${sub.slug}`}
                    className="text-xs uppercase tracking-wider font-semibold text-emerald inline-flex items-center gap-1 hover:text-olive"
                  >
                    View Specs & Inquire <ArrowUpRight className="w-3.5 h-3.5 text-olive" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <ProjectGallery images={GALLERY} title="Spatial & Theatrical Installations" />

      {/* Enquiry Form */}
      <section id="inquiry" className="py-24 bg-cream border-t border-beige/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm
            defaultService="murals"
            formId="form_service_murals"
            title="Inquire on Mural or Commercial Art"
            subtitle="Tell us about your physical space, surface dimensions, and creative theme."
          />
        </div>
      </section>
    </>
  );
}
