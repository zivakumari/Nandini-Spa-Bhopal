import { BUSINESS_CONFIG } from '../config/business';

export interface RouteSEOConfig {
  title: string;
  description: string;
  canonicalPath: string;
  robots?: string;
  keywords?: string;
  ogType?: 'website' | 'article' | 'place';
  ogImage?: string;
  h1: string;
}

/**
 * Verified absolute base URL for production
 */
export const getProductionBaseUrl = (): string => {
  if (typeof window !== 'undefined' && window.location.origin && !window.location.origin.includes('localhost') && !window.location.origin.includes('127.0.0.1')) {
    return window.location.origin.replace(/\/+$/, '');
  }
  return (BUSINESS_CONFIG.siteUrl || 'https://www.nandinispa.online').replace(/\/+$/, '');
};

/**
 * Route-by-route metadata registry
 */
export const ROUTE_SEO: Record<string, RouteSEOConfig> = {
  home: {
    title: 'Best Spa in Pune | Luxury Body Massage Centre in Hadapsar',
    description: 'Experience the best spa in Pune at Nandini Spa, Hadapsar. Therapeutic full body massage, luxury couple spa & private suites. Call +91 90604 33848!',
    canonicalPath: '/',
    robots: 'index, follow',
    keywords: 'Best Spa in Pune, Spa in Pune, Massage Centre in Pune, Body Massage Centre in Pune, Full Body Massage in Pune, Luxury Spa in Pune, Spa in Hadapsar Pune, Spa Near Me, Spa near Sade Satra Nali, Spa in Hadapsar, Massage Spa in Pune',
    ogType: 'website',
    ogImage: '/nandini-spa-location-updated.png',
    h1: 'Best Spa in Pune — Luxury Body Massage & Wellness Sanctuary',
  },
  about: {
    title: 'About Nandini Spa Pune | Master Therapists & Sanctuary Ethos',
    description: 'Discover Nandini Spa in Hadapsar, Pune. Learn about our master kinesiology therapists, 100% private sound-damped suites & pure organic botanical standards.',
    canonicalPath: '/about',
    robots: 'index, follow',
    keywords: 'About Nandini Spa Pune, Professional Massage Centre Pune, Best Spa in Pune, Certified Massage Therapists Pune, Hadapsar Wellness Clinic, Sade Satra Nali Spa Pune',
    ogType: 'website',
    ogImage: '/nandini-logo-horizontal.png',
    h1: 'About Nandini Spa Sanctuary in Pune',
  },
  services: {
    title: 'Spa Services & Massage Pricing Pune | Nandini Spa Menu',
    description: 'Explore spa services and transparent massage prices in Pune at Nandini Spa. Full body massage, Swedish, Thai & couple packages from ₹1,799. Book online!',
    canonicalPath: '/services',
    robots: 'index, follow',
    keywords: 'Spa Services in Pune, Massage Centre in Pune, Spa Prices Pune, Body Massage Price Pune, Deep Tissue Massage Pune, Best Spa Centre in Pune',
    ogType: 'website',
    ogImage: '/nandini-logo-horizontal.png',
    h1: 'Restorative Spa Therapies & Treatment Tariffs in Pune',
  },
  fullBodyMassage: {
    title: 'Full Body Massage in Pune | Best Body Massage Centre Hadapsar',
    description: 'Looking for full body massage in Pune? Nandini Spa Hadapsar offers deep tissue, Swedish & Balinese bodywork in private ensuite suites from ₹2,499. Call now!',
    canonicalPath: '/full-body-massage',
    robots: 'index, follow',
    keywords: 'Full Body Massage in Pune, Body Massage Centre in Pune, Best Body Massage Pune, Deep Tissue Massage Pune, Massage Centre in Hadapsar, Body Massage Near Me',
    ogType: 'website',
    ogImage: '/nandini-spa-location-updated.png',
    h1: 'Therapeutic Full Body Massage in Pune — Deep Tissue & Swedish Bodywork',
  },
  coupleSpa: {
    title: 'Couple Spa in Pune | Private VIP Suite Massage | Nandini Spa',
    description: 'Book a luxury couple spa in Pune at Nandini Spa Hadapsar. Private VIP suite, side-by-side synchronized massages, floral foot soaks & herbal tisanes. Reserve now!',
    canonicalPath: '/couple-spa',
    robots: 'index, follow',
    keywords: 'Couple Spa in Pune, Couple Massage in Pune, Couples Spa Package Pune, Romantic Spa Pune, VIP Couple Suite Hadapsar, Best Spa in Pune for Couples',
    ogType: 'website',
    ogImage: '/nandini-spa-location-updated.png',
    h1: 'Luxury Couple Spa in Pune — Private VIP Suite & Synchronized Massages',
  },
  luxurySpa: {
    title: 'Luxury Spa in Pune | 5-Star Wellness Sanctuary in Hadapsar',
    description: 'Experience Pune’s finest luxury spa at Nandini Spa, Hadapsar. Acoustically damped private suites, ensuite rainfall showers & organic botanicals. Daily 9 AM – 10 PM.',
    canonicalPath: '/luxury-spa',
    robots: 'index, follow',
    keywords: 'Luxury Spa in Pune, Premium Spa in Pune, 5 Star Spa Experience Pune, Best Spa in Pune, VIP Spa Sanctuary Hadapsar, Executive Wellness Pune',
    ogType: 'website',
    ogImage: '/nandini-spa-location-updated.png',
    h1: '5-Star Luxury Spa in Pune — Executive Wellness & Private Suites',
  },
  thaiMassage: {
    title: 'Thai Massage in Pune | Traditional Yoga Stretch & Mobility Spa',
    description: 'Authentic Thai massage in Pune at Nandini Spa, Hadapsar. Traditional Nuad Thai, assisted yoga stretching & Sen meridian pressure from ₹2,899. Call concierge!',
    canonicalPath: '/thai-massage',
    robots: 'index, follow',
    keywords: 'Thai Massage in Pune, Traditional Thai Massage Pune, Thai Bodywork Hadapsar Pune, Assisted Yoga Stretch Pune, Deep Stretch Massage Pune',
    ogType: 'website',
    ogImage: '/nandini-spa-location-updated.png',
    h1: 'Traditional Thai Massage in Pune — Assisted Yoga Stretch & Mobility',
  },
  aromatherapyMassage: {
    title: 'Aromatherapy Massage in Pune | Organic Essential Oil Spa',
    description: 'Restore calm with aromatherapy massage in Pune at Nandini Spa Hadapsar. Pure lavender, eucalyptus & chamomile essential oils for stress & sleep from ₹2,399.',
    canonicalPath: '/aromatherapy-massage',
    robots: 'index, follow',
    keywords: 'Aromatherapy Massage Pune, Aromatherapy Spa in Pune, Essential Oil Massage Pune, Relaxation Spa in Pune, Best Spa in Hadapsar Pune',
    ogType: 'website',
    ogImage: '/nandini-spa-location-updated.png',
    h1: 'Therapeutic Aromatherapy Massage in Pune — Organic Botanical Healing',
  },
  swedishMassage: {
    title: 'Swedish Massage in Pune | Stress & Neck Relief | Nandini Spa',
    description: 'Classic Swedish massage in Pune at Nandini Spa Hadapsar. Long rhythmic effleurage, neck & shoulder decompression & desk fatigue relief from ₹2,499. Book today!',
    canonicalPath: '/swedish-massage',
    robots: 'index, follow',
    keywords: 'Swedish Massage Pune, Swedish Massage in Pune, Relaxation Massage Pune, Neck and Shoulder Massage Pune, Body Massage Centre in Pune',
    ogType: 'website',
    ogImage: '/nandini-spa-location-updated.png',
    h1: 'Classic Swedish Massage in Pune — Stress Recovery & Muscular Decompression',
  },
  massageCentreMpNagar: {
    title: 'Massage Centre in Hadapsar Pune | Nandini Spa Sanctuary',
    description: 'Visit Nandini Spa, the premier massage centre in Hadapsar, Pune at Rohan Plaza, Sade Satra Nali. Private luxury suites. Call +91 90604 33848!',
    canonicalPath: '/massage-centre-mp-nagar',
    robots: 'index, follow',
    keywords: 'Massage Centre in Hadapsar, Spa in Hadapsar Pune, Best Spa Near Hadapsar, Spa Near Sade Satra Nali, Massage Centre Near Rohan Plaza, Massage Near Me Pune, Spa on DP Road Hadapsar, Massage Spa in Pune',
    ogType: 'place',
    ogImage: '/nandini-spa-location-updated.png',
    h1: 'Premier Massage Centre in Hadapsar, Pune — Nandini Spa Sanctuary',
  },
  contact: {
    title: 'Contact Nandini Spa Pune | Location, Directions & Phone',
    description: 'Contact Nandini Spa at Rohan Plaza, Hadapsar, Pune. Open daily 9 AM – 10 PM. Call +91 90604 33848, email sannybhai0088@gmail.com, or get Google Maps directions!',
    canonicalPath: '/contact',
    robots: 'index, follow',
    keywords: 'Contact Nandini Spa Pune, Spa in Hadapsar Pune, Nandini Spa Phone, Spa Directions Pune, Massage Centre Near Sade Satra Nali, Spa Near Me, Spa at Rohan Plaza',
    ogType: 'place',
    ogImage: '/nandini-spa-location-updated.png',
    h1: 'Contact Nandini Spa — Official Pune Location & Concierge',
  },
  booking: {
    title: 'Book Spa Appointment in Pune | Nandini Spa Online Reservation',
    description: 'Reserve your spa and massage appointment online at Nandini Spa Pune. Instant confirmation for full body massage, couples suites & Thai bodywork. Daily 9 AM – 10 PM.',
    canonicalPath: '/booking',
    robots: 'index, follow',
    keywords: 'Spa Booking in Pune, Book Spa Appointment Pune, Nandini Spa Reservation, Online Spa Booking Hadapsar, Massage Appointment Pune',
    ogType: 'website',
    ogImage: '/nandini-logo-horizontal.png',
    h1: 'Reserve Your Spa Sanctuary Appointment in Pune',
  },
  gallery: {
    title: 'Sanctuary Photo Gallery | Nandini Spa Pune Treatment Suites',
    description: 'Tour Nandini Spa Pune through our photo gallery. Explore private luxury suites, ensuite rainfall showers, basalt stone rituals & botanical spa amenities.',
    canonicalPath: '/gallery',
    robots: 'index, follow',
    keywords: 'Nandini Spa Gallery, Spa Photos Pune, Massage Therapy Rooms Pune, Spa Suite Images Hadapsar, Luxury Spa Pune Pictures',
    ogType: 'website',
    ogImage: '/nandini-spa-location-updated.png',
    h1: 'Visual Tour of Nandini Spa Sanctuary in Pune',
  },
  privacyPolicy: {
    title: 'Privacy Policy | Nandini Spa Pune',
    description: 'Read the privacy policy for Nandini Spa Pune. Learn how we handle guest inquiries, appointment details, website cookies, and personal data securely.',
    canonicalPath: '/privacy-policy',
    robots: 'index, follow',
    keywords: 'Nandini Spa Privacy Policy, Spa Data Protection Pune',
    ogType: 'website',
    ogImage: '/nandini-logo-horizontal.png',
    h1: 'Privacy Policy & Guest Data Protection',
  },
  terms: {
    title: 'Terms & Sanctuary Etiquette | Nandini Spa Pune',
    description: 'Review the terms of service, appointment cancellation policies, health contraindications, and sanctuary etiquette for Nandini Spa in Pune.',
    canonicalPath: '/terms',
    robots: 'index, follow',
    keywords: 'Nandini Spa Terms of Service, Spa Cancellation Policy Pune, Sanctuary Etiquette Guidelines',
    ogType: 'website',
    ogImage: '/nandini-logo-horizontal.png',
    h1: 'Terms of Service & Sanctuary Guidelines',
  },
  notFound: {
    title: 'Page Not Found (404) | Nandini Spa Pune',
    description: 'The page you requested could not be found. Explore our therapeutic spa treatments, full body massage options, or contact our concierge in Pune.',
    canonicalPath: '/404',
    robots: 'noindex, follow',
    keywords: 'Page Not Found, Nandini Spa Pune 404',
    ogType: 'website',
    ogImage: '/nandini-logo-horizontal.png',
    h1: '404 — Sanctuary Pathway Not Found',
  },
};

/**
 * Generate LocalBusiness / DaySpa Schema.org JSON-LD
 */
export const generateLocalBusinessSchema = (baseUrl: string) => {
  return {
    '@context': 'https://schema.org',
    '@type': ['DaySpa', 'HealthAndBeautyBusiness'],
    '@id': `${baseUrl}/#spa`,
    name: BUSINESS_CONFIG.brandName,
    alternateName: `${BUSINESS_CONFIG.brandName} & Wellness Sanctuary Pune`,
    description: BUSINESS_CONFIG.shortDescription,
    url: baseUrl,
    telephone: BUSINESS_CONFIG.phone ? BUSINESS_CONFIG.phone.replace(/[^0-9+]/g, '') : '+919060433848',
    email: BUSINESS_CONFIG.email,
    logo: `${baseUrl}/nandini-logo-horizontal.png`,
    image: [
      `${baseUrl}/nandini-spa-location-updated.png`,
      `${baseUrl}/nandini-logo-horizontal.png`,
      `${baseUrl}/nandini-emblem.png`,
    ],
    priceRange: '₹₹ (₹1,799 – ₹5,899)',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, UPI, Credit Card, Debit Card, Net Banking',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_CONFIG.streetAddressPlaceholder,
      addressLocality: BUSINESS_CONFIG.city,
      addressRegion: BUSINESS_CONFIG.state,
      ...(BUSINESS_CONFIG.zipCode ? { postalCode: BUSINESS_CONFIG.zipCode } : {}),
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS_CONFIG.maps.latitude,
      longitude: BUSINESS_CONFIG.maps.longitude,
    },
    hasMap: BUSINESS_CONFIG.maps.embedUrl,
    sameAs: [
      BUSINESS_CONFIG.maps.placeUrl,
      BUSINESS_CONFIG.socials?.instagram,
      BUSINESS_CONFIG.socials?.facebook,
      BUSINESS_CONFIG.socials?.tripadvisor,
    ].filter(Boolean),
    openingHours: 'Mo-Su 09:00-22:00',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '09:00',
        closes: '22:00',
      },
    ],
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: 'Pune',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Hadapsar',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Sade Satra Nali',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Keshav Nagar',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Amanora Park',
      },
    ],
    amenityFeature: [
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Private Climate-Controlled En-Suite Showers',
        value: true,
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Autoclaved Fresh Linens for Every Guest',
        value: true,
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Organic Wildcrafted Carrier & Essential Oils',
        value: true,
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Certified Kinesiologists & Ayurvedic Practitioners',
        value: true,
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Nandini Spa Restorative Treatments Catalog',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Nandini Kinetic Muscle Reset & Deep Tissue',
            description: 'Precision targeted trigger point therapy addressing dense sub-layer tightness, postural compression, and physical fatigue.',
          },
          price: '2699',
          priceCurrency: 'INR',
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Warm Basalt Stone & Geothermal Therapy',
            description: 'Mineral-rich volcanic basalt stones smoothed by ocean waves, heated to therapeutic perfection to melt stress away.',
          },
          price: '3199',
          priceCurrency: 'INR',
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Authentic Shirodhara & Golden Abhyanga',
            description: 'A rhythmic flow of warm medicated herbal oils poured over the brow accompanied by synchronized dosha bodywork.',
          },
          price: '3499',
          priceCurrency: 'INR',
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Nandini Sanctuary Couples Haven',
            description: 'Synchronized dual massage in our premier VIP suite featuring private hydro-tub, floral foot bath, and artisan refreshments.',
          },
          price: '5899',
          priceCurrency: 'INR',
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Botanical Eucalyptus & Lavender Aromatherapy',
            description: 'Feather-light flowing Swedish effleurage enriched with pure single-origin lavender, vetiver, and eucalyptus botanicals in Pune.',
          },
          price: '2399',
          priceCurrency: 'INR',
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Swedish Stress Recovery & Neck Decompression',
            description: 'Classic European rhythmic bodywork dedicated to erasing postural desk strain, trapezius stiffness, and fatigue in Hadapsar, Pune.',
          },
          price: '2499',
          priceCurrency: 'INR',
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Traditional Thai Assisted Stretch & Mobility',
            description: 'Dynamic mat bodywork combining acupressure along Sen energy lines with assisted yoga-based passive stretches in Pune.',
          },
          price: '2899',
          priceCurrency: 'INR',
        },
      ],
    },
  };
};

/**
 * Generate WebSite Schema.org JSON-LD
 */
export const generateWebSiteSchema = (baseUrl: string) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: BUSINESS_CONFIG.brandName,
    alternateName: `${BUSINESS_CONFIG.brandName} Pune`,
    url: baseUrl,
    description: BUSINESS_CONFIG.shortDescription,
    inLanguage: 'en-IN',
    publisher: {
      '@id': `${baseUrl}/#spa`,
    },
  };
};

/**
 * Generate BreadcrumbList Schema.org JSON-LD
 */
export const generateBreadcrumbsSchema = (
  baseUrl: string,
  crumbs: Array<{ name: string; path: string }>
) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: `${baseUrl}${crumb.path === '/' ? '' : crumb.path}`,
    })),
  };
};

/**
 * Generate FAQPage Schema.org JSON-LD
 */
export const generateFAQSchema = (faqs: Array<{ q: string; a: string }>) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
};

/**
 * Generate Service Schema.org JSON-LD
 */
export const generateServiceSchema = (
  baseUrl: string,
  serviceName: string,
  description: string,
  serviceUrl: string,
  price?: string,
  providerName = BUSINESS_CONFIG.brandName
) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    description: description,
    url: `${baseUrl}${serviceUrl}`,
    provider: {
      '@type': 'DaySpa',
      name: providerName,
      url: baseUrl,
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Pune',
    },
    ...(price
      ? {
          offers: {
            '@type': 'Offer',
            price: price,
            priceCurrency: 'INR',
          },
        }
      : {}),
  };
};
