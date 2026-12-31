import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('Error: dist/index.html does not exist. Run "vite build" first.');
  process.exit(1);
}

const templateHtml = fs.readFileSync(templatePath, 'utf8');

const BASE_URL = (process.env.VITE_SITE_URL || 'https://www.nandinispa.store').replace(/\/+$/, '');

const NAP_DETAILS = {
  name: 'Nandini Spa',
  streetAddress: 'Rohan Plaza, C 301, DP Rd, above Aarambh Banquet Hall, Sade Satra Nali, Hadapsar',
  addressLocality: 'Pune',
  addressRegion: 'Maharashtra',
  postalCode: '411028',
  country: 'IN',
  phone: '+91 90604 33848',
  phoneTel: '+919060433848',
  email: 'sannybhai0088@gmail.com',
  hours: 'Open Daily: 9:00 AM – 10:00 PM (Monday – Sunday)',
  latitude: 18.5089,
  longitude: 73.9260,
  mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Rohan+Plaza%2C+C+301%2C+DP+Rd%2C+above+Aarambh+Banquet+Hall%2C+Sade+Satra+Nali%2C+Hadapsar%2C+Pune%2C+Maharashtra+411028',
  embedUrl: 'https://maps.google.com/maps?q=Rohan%20Plaza%2C%20C%20301%2C%20DP%20Rd%2C%20above%20Aarambh%20Banquet%20Hall%2C%20Sade%20Satra%20Nali%2C%20Hadapsar%2C%20Pune%2C%20Maharashtra%20411028&t=&z=16&ie=UTF8&iwloc=B&output=embed',
};

const routes = [
  {
    path: '/',
    outputPath: path.join(distDir, 'index.html'),
    title: 'Best Spa in Pune | Luxury Body Massage Centre in Hadapsar',
    description: 'Experience the best spa in Pune at Nandini Spa, Hadapsar. Therapeutic full body massage, luxury couple spa & private suites. Call +91 90604 33848!',
    h1: 'Best Spa in Pune — Luxury Body Massage & Wellness Sanctuary',
    ogImage: '/nandini-spa-og.jpg',
    robots: 'index, follow',
    summary: 'Therapeutic musculoskeletal bodywork, hydrothermal volcanic basalt stones, and authentic Ayurvedic rituals in private climate-controlled suites in Hadapsar, Pune.',
    faqs: [
      {
        q: 'Where is Nandini Spa located in Pune?',
        a: 'Nandini Spa is located at Rohan Plaza, C 301, DP Rd, above Aarambh Banquet Hall, Sade Satra Nali, Hadapsar, Pune, Maharashtra 411028.',
      },
      {
        q: 'What are the operating hours of Nandini Spa Pune?',
        a: 'Nandini Spa is open daily from 9:00 AM to 10:00 PM Monday through Sunday to accommodate business travelers, hotel guests, and local residents.',
      },
      {
        q: 'How can I book an appointment at Nandini Spa Pune?',
        a: 'You can book online at https://www.nandinispa.store/booking, call our concierge at +91 90604 33848, email sannybhai0088@gmail.com, or message us on WhatsApp.',
      },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        name: 'Nandini Spa',
        alternateName: 'Nandini Spa Pune',
        url: `${BASE_URL}/`,
        description: 'An exquisite restorative wellness and spa sanctuary in Hadapsar, Pune, Maharashtra.',
        inLanguage: 'en-IN',
        publisher: {
          '@id': `${BASE_URL}/#spa`,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': ['DaySpa', 'HealthAndBeautyBusiness'],
        '@id': `${BASE_URL}/#spa`,
        name: 'Nandini Spa',
        alternateName: 'Nandini Spa & Wellness Sanctuary Pune',
        description: 'An exquisite restorative wellness and spa sanctuary in Hadapsar, Pune, Maharashtra. Uniting therapeutic deep-tissue bodywork, warm basalt stone care, authentic Ayurvedic rituals, and calming botanical aromatherapy in quiet, climate-controlled suites.',
        url: `${BASE_URL}/`,
        telephone: NAP_DETAILS.phoneTel,
        email: NAP_DETAILS.email,
        logo: `${BASE_URL}/nandini-logo-horizontal.png`,
        image: [
          `${BASE_URL}/nandini-spa-og.jpg`,
          `${BASE_URL}/nandini-logo-horizontal.png`,
          `${BASE_URL}/nandini-emblem.png`,
        ],
        priceRange: '₹₹ (₹1,799 - ₹5,899)',
        currenciesAccepted: 'INR',
        paymentAccepted: 'Cash, UPI, Credit Card, Debit Card, Net Banking',
        address: {
          '@type': 'PostalAddress',
          streetAddress: NAP_DETAILS.streetAddress,
          addressLocality: NAP_DETAILS.addressLocality,
          addressRegion: NAP_DETAILS.addressRegion,
          postalCode: NAP_DETAILS.postalCode,
          addressCountry: NAP_DETAILS.country,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: NAP_DETAILS.latitude,
          longitude: NAP_DETAILS.longitude,
        },
        hasMap: NAP_DETAILS.embedUrl,
        sameAs: [
          NAP_DETAILS.mapsUrl,
        ],
        openingHours: 'Mo-Su 09:00-22:00',
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '09:00',
            closes: '22:00',
          },
        ],
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Pune' },
          { '@type': 'AdministrativeArea', name: 'Hadapsar' },
          { '@type': 'AdministrativeArea', name: 'Sade Satra Nali' },
          { '@type': 'AdministrativeArea', name: 'Keshav Nagar' },
          { '@type': 'AdministrativeArea', name: 'Amanora Park' },
        ],
      },
    ],
  },
  {
    path: '/about',
    outputPath: path.join(distDir, 'about', 'index.html'),
    title: 'About Nandini Spa Pune | Master Therapists & Sanctuary Ethos',
    description: 'Discover Nandini Spa in Hadapsar, Pune. Learn about our master kinesiology therapists, 100% private sound-damped suites & pure organic botanical standards.',
    h1: 'About Nandini Spa Sanctuary in Pune',
    ogImage: '/nandini-logo-horizontal.png',
    robots: 'index, follow',
    summary: 'Founded on the conviction that authentic wellness requires thoughtful anatomical care, unadulterated botanicals, and total sensory calm in Hadapsar, Pune.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        '@id': `${BASE_URL}/about#webpage`,
        url: `${BASE_URL}/about`,
        name: 'About Nandini Spa Pune',
        description: 'Learn about Nandini Spa Pune, certified master kinesiologists, private suites, and organic botanical care in Hadapsar.',
        isPartOf: { '@id': `${BASE_URL}/#website` },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'About Us', item: `${BASE_URL}/about` },
        ],
      },
    ],
  },
  {
    path: '/services',
    outputPath: path.join(distDir, 'services', 'index.html'),
    title: 'Spa Services & Massage Pricing Pune | Nandini Spa Menu',
    description: 'Explore spa services and transparent massage prices in Pune at Nandini Spa. Full body massage, Swedish, Thai & couple packages from ₹1,799. Book online!',
    h1: 'Restorative Spa Therapies & Treatment Tariffs in Pune',
    ogImage: '/nandini-logo-horizontal.png',
    robots: 'index, follow',
    summary: 'Explore our curated menu of musculoskeletal bodywork, hydrothermal stone care, and organic cellular facials with transparent tariffs in INR (₹).',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services & Pricing', path: '/services' },
    ],
    faqs: [
      {
        q: 'What is provided for my appointment at Nandini Spa?',
        a: 'We provide single-use organic modesty undergarments, plush waffle robes, and sanitized slippers. During your session, you are fully draped with freshly warmed towels, uncovering only the specific muscle area being treated.',
      },
      {
        q: 'How early should I arrive in Pune?',
        a: 'Please arrive 15 minutes prior to your scheduled reservation to unwind in our hydro-reflection lounge with a welcoming tisane and complete your wellness diagnostic sheet.',
      },
      {
        q: 'Can I adjust the massage pressure during my session?',
        a: 'Always. Your therapist will confirm your preferred depth (light, medium, or firm therapeutic) before starting. You are encouraged to communicate any adjustments at any time during your therapy.',
      },
      {
        q: 'Do your botanical oils accommodate skin sensitivities?',
        a: 'Yes. Our carrier oils (such as cold-pressed sweet almond, golden jojoba, and cold-pressed black sesame) are food-grade and free of synthetic stabilizers. Hypoallergenic organic grapeseed oil is always available upon request.',
      },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services & Pricing', item: `${BASE_URL}/services` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is provided for my appointment at Nandini Spa?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'We provide single-use organic modesty undergarments, plush waffle robes, and sanitized slippers. During your session, you are fully draped with freshly warmed towels, uncovering only the specific muscle area being treated.',
            },
          },
          {
            '@type': 'Question',
            name: 'How early should I arrive in Pune?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Please arrive 15 minutes prior to your scheduled reservation to unwind in our hydro-reflection lounge with a welcoming tisane and complete your wellness diagnostic sheet.',
            },
          },
        ],
      },
    ],
  },
  {
    path: '/massage-centre-mp-nagar',
    outputPath: path.join(distDir, 'massage-centre-mp-nagar', 'index.html'),
    title: 'Massage Centre in Hadapsar Pune | Nandini Spa Sanctuary',
    description: 'Visit Nandini Spa, the premier massage centre in Hadapsar, Pune at Rohan Plaza, Sade Satra Nali. Private luxury suites. Call +91 90604 33848!',
    h1: 'Premier Massage Centre in Hadapsar, Pune — Nandini Spa Sanctuary',
    ogImage: '/nandini-spa-og.jpg',
    robots: 'index, follow',
    summary: 'Centrally located massage centre at Rohan Plaza, C 301, DP Rd, above Aarambh Banquet Hall, Sade Satra Nali, Hadapsar, Pune, Maharashtra 411028.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Massage Centre Hadapsar', path: '/massage-centre-mp-nagar' },
    ],
    faqs: [
      {
        q: 'Where is Nandini Spa located in Hadapsar, Pune?',
        a: 'Nandini Spa is situated at Rohan Plaza, C 301, DP Rd, above Aarambh Banquet Hall, Sade Satra Nali, Hadapsar, Pune, Maharashtra 411028.',
      },
      {
        q: 'What are the operating hours of Nandini Spa in Hadapsar?',
        a: 'Nandini Spa is open daily from 9:00 AM to 10:00 PM Monday through Sunday.',
      },
      {
        q: 'What services are offered at Nandini Spa Hadapsar?',
        a: 'We offer therapeutic Full Body Massage, Swedish Massage, Aromatherapy, Traditional Thai Massage, Basalt Stone Therapy, and VIP Couple Spa packages.',
      },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': ['DaySpa', 'HealthAndBeautyBusiness'],
        name: 'Nandini Spa — Massage Centre in Hadapsar Pune',
        description: 'Premier massage centre in Hadapsar, Pune offering full body massage, couple spa, Swedish & Thai bodywork in private luxury suites.',
        url: `${BASE_URL}/massage-centre-mp-nagar`,
        telephone: NAP_DETAILS.phoneTel,
        email: NAP_DETAILS.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: NAP_DETAILS.streetAddress,
          addressLocality: NAP_DETAILS.addressLocality,
          addressRegion: NAP_DETAILS.addressRegion,
          postalCode: NAP_DETAILS.postalCode,
          addressCountry: NAP_DETAILS.country,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: NAP_DETAILS.latitude,
          longitude: NAP_DETAILS.longitude,
        },
        hasMap: NAP_DETAILS.embedUrl,
        openingHours: 'Mo-Su 09:00-22:00',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Massage Centre Hadapsar', item: `${BASE_URL}/massage-centre-mp-nagar` },
        ],
      },
    ],
  },
  {
    path: '/full-body-massage',
    outputPath: path.join(distDir, 'full-body-massage', 'index.html'),
    title: 'Full Body Massage in Pune | Best Body Massage Centre Hadapsar',
    description: 'Looking for full body massage in Pune? Nandini Spa Hadapsar offers deep tissue, Swedish & Balinese bodywork in private ensuite suites from ₹2,499. Call now!',
    h1: 'Therapeutic Full Body Massage in Pune — Deep Tissue & Swedish Bodywork',
    ogImage: '/nandini-spa-og.jpg',
    robots: 'index, follow',
    summary: 'Precision trigger-point therapy, myofascial release, heated basalt stones, and organic botanical massage in private climate suites in Hadapsar, Pune.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Full Body Massage Pune', path: '/full-body-massage' },
    ],
    faqs: [
      {
        q: 'What is included in a full body massage session at Nandini Spa Pune?',
        a: 'Every full body massage includes a preliminary muscular posture check, a warm floral foot soak, custom-blended organic carrier oils, full anatomical manipulation from neck to toes in a private climate-controlled suite, ensuite hot rainfall shower amenities, and a soothing herbal tisane.',
      },
      {
        q: 'Which full body massage is best for chronic neck, shoulder, and back stiffness?',
        a: 'Our signature Nandini Kinetic Muscle Reset & Deep Tissue Therapy is specifically formulated for chronic postural strain, office computer fatigue, and deep muscle spasms.',
      },
      {
        q: 'What should I wear during the massage, and how is guest privacy maintained?',
        a: 'Your modesty and comfort are our absolute priority. We provide sterile single-use disposable undergarments, plush waffle robes, and sanitized slippers. During therapy, you remain fully draped under freshly autoclaved warm towels.',
      },
      {
        q: 'Where in Pune is Nandini Spa located for body massage appointments?',
        a: 'Nandini Spa is located at Rohan Plaza, C 301, DP Rd, above Aarambh Banquet Hall, Sade Satra Nali, Hadapsar, Pune, Maharashtra 411028.',
      },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Full Body Massage in Pune',
        description: 'Looking for full body massage in Pune? Nandini Spa Hadapsar offers deep tissue, Swedish & Balinese massage.',
        url: `${BASE_URL}/full-body-massage`,
        provider: {
          '@type': 'DaySpa',
          name: 'Nandini Spa',
          url: `${BASE_URL}/`,
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Pune',
        },
        offers: {
          '@type': 'Offer',
          price: '2499',
          priceCurrency: 'INR',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Full Body Massage Pune', item: `${BASE_URL}/full-body-massage` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is included in a full body massage session at Nandini Spa Pune?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Every full body massage includes a preliminary muscular posture check, a warm floral foot soak, custom-blended organic carrier oils, full anatomical manipulation from neck to toes in a private climate-controlled suite, ensuite hot rainfall shower amenities, and a soothing herbal tisane.',
            },
          },
          {
            '@type': 'Question',
            name: 'Where in Pune is Nandini Spa located for body massage appointments?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Nandini Spa is located at Rohan Plaza, C 301, DP Rd, above Aarambh Banquet Hall, Sade Satra Nali, Hadapsar, Pune, Maharashtra 411028.',
            },
          },
        ],
      },
    ],
  },
  {
    path: '/couple-spa',
    outputPath: path.join(distDir, 'couple-spa', 'index.html'),
    title: 'Couple Spa in Pune | Private VIP Suite Massage | Nandini Spa',
    description: 'Book a luxury couple spa in Pune at Nandini Spa Hadapsar. Private VIP suite, side-by-side synchronized massages, floral foot soaks & herbal tisanes. Reserve now!',
    h1: 'Luxury Couple Spa in Pune — Private VIP Suite & Synchronized Massages',
    ogImage: '/nandini-spa-og.jpg',
    robots: 'index, follow',
    summary: 'Private VIP executive suite seclusion for couples in Pune with synchronized 75-minute therapeutic massages, rose foot soak, and private rainfall shower.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Couple Spa Pune', path: '/couple-spa' },
    ],
    faqs: [
      {
        q: 'What is included in the Nandini Sanctuary Couples Haven package in Pune?',
        a: 'The Couples Haven includes complete private VIP suite seclusion for 90 minutes, side-by-side bespoke 75-minute therapeutic massages, warm rose and mint mineral foot soak rituals, private ensuite rainfall shower amenities, and artisan herbal tisanes.',
      },
      {
        q: 'Can both partners choose different massage therapies during the couple spa session?',
        a: 'Yes. One partner can select firm deep tissue therapy while the other enjoys gentle lavender aromatherapy or warm basalt stone care. Each therapist tailors pressure and techniques individually.',
      },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Couple Spa in Pune',
        description: 'Reconnect with our luxury couple spa in Pune at Nandini Spa. Private VIP suites, side-by-side synchronized massages, floral foot soaks & herbal tisanes in Hadapsar.',
        url: `${BASE_URL}/couple-spa`,
        provider: {
          '@type': 'DaySpa',
          name: 'Nandini Spa',
          url: `${BASE_URL}/`,
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Pune',
        },
        offers: {
          '@type': 'Offer',
          price: '5899',
          priceCurrency: 'INR',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Couple Spa Pune', item: `${BASE_URL}/couple-spa` },
        ],
      },
    ],
  },
  {
    path: '/luxury-spa',
    outputPath: path.join(distDir, 'luxury-spa', 'index.html'),
    title: 'Luxury Spa in Pune | 5-Star Wellness Sanctuary in Hadapsar',
    description: 'Experience Pune’s finest luxury spa at Nandini Spa, Hadapsar. Acoustically damped private suites, ensuite rainfall showers & organic botanicals. Daily 9 AM – 10 PM.',
    h1: '5-Star Luxury Spa in Pune — Executive Wellness & Private Suites',
    ogImage: '/nandini-spa-og.jpg',
    robots: 'index, follow',
    summary: 'Pune’s most distinguished wellness sanctuary featuring sound-damped private suites, ensuite rainfall showers, certified kinesiologists, and pure wildcrafted botanicals.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Luxury Spa Pune', path: '/luxury-spa' },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Luxury Spa in Pune',
        description: 'Experience Pune’s most refined luxury spa. Private ensuite rainfall showers, sound-damped therapy suites, 100% organic botanicals & bespoke Ayurvedic bodywork in Hadapsar.',
        url: `${BASE_URL}/luxury-spa`,
        provider: {
          '@type': 'DaySpa',
          name: 'Nandini Spa',
          url: `${BASE_URL}/`,
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Pune',
        },
        offers: {
          '@type': 'Offer',
          price: '3499',
          priceCurrency: 'INR',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Luxury Spa Pune', item: `${BASE_URL}/luxury-spa` },
        ],
      },
    ],
  },
  {
    path: '/thai-massage',
    outputPath: path.join(distDir, 'thai-massage', 'index.html'),
    title: 'Thai Massage in Pune | Traditional Yoga Stretch & Mobility Spa',
    description: 'Authentic Thai massage in Pune at Nandini Spa, Hadapsar. Traditional Nuad Thai, assisted yoga stretching & Sen meridian pressure from ₹2,899. Call concierge!',
    h1: 'Traditional Thai Massage in Pune — Assisted Yoga Stretch & Mobility',
    ogImage: '/nandini-spa-og.jpg',
    robots: 'index, follow',
    summary: 'Ancient Nuad Thai bodywork combining assisted yoga passive stretching and rhythmic Sen line acupressure on comfortable floor mats in Hadapsar, Pune.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Thai Massage Pune', path: '/thai-massage' },
    ],
    faqs: [
      {
        q: 'What is Traditional Thai Massage at Nandini Spa Pune?',
        a: 'Traditional Thai Massage is an ancient bodywork system integrating guided passive yoga stretches, joint mobilization, and rhythmic acupressure along biological Sen channels. It is practiced fully clothed on a comfortable floor mat with sterile loose cotton clothing provided.',
      },
      {
        q: 'What are the benefits of Thai massage for desk workers and athletes in Pune?',
        a: 'Thai massage decompresses the spine, lengthens tight hamstrings, opens restricted hip flexors from prolonged sitting, and stimulates lymphatic circulation without applying heavy body oils.',
      },
      {
        q: 'Where in Pune is Nandini Spa located for Thai massage?',
        a: 'Nandini Spa is located at Rohan Plaza, C 301, DP Rd, above Aarambh Banquet Hall, Sade Satra Nali, Hadapsar, Pune, Maharashtra 411028.',
      },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Traditional Thai Massage in Pune',
        description: 'Restore joint mobility with authentic Thai massage in Pune at Nandini Spa, Hadapsar. Traditional passive stretching, Sen line acupressure & relief from ₹2,899.',
        url: `${BASE_URL}/thai-massage`,
        provider: {
          '@type': 'DaySpa',
          name: 'Nandini Spa',
          url: `${BASE_URL}/`,
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Pune',
        },
        offers: {
          '@type': 'Offer',
          price: '2899',
          priceCurrency: 'INR',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Thai Massage Pune', item: `${BASE_URL}/thai-massage` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is Traditional Thai Massage at Nandini Spa Pune?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Traditional Thai Massage is an ancient bodywork system integrating guided passive yoga stretches, joint mobilization, and rhythmic acupressure along biological Sen channels. It is practiced fully clothed on a comfortable floor mat with sterile loose cotton clothing provided.',
            },
          },
          {
            '@type': 'Question',
            name: 'Where in Pune is Nandini Spa located for Thai massage?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Nandini Spa is located at Rohan Plaza, C 301, DP Rd, above Aarambh Banquet Hall, Sade Satra Nali, Hadapsar, Pune, Maharashtra 411028.',
            },
          },
        ],
      },
    ],
  },
  {
    path: '/swedish-massage',
    outputPath: path.join(distDir, 'swedish-massage', 'index.html'),
    title: 'Swedish Massage in Pune | Stress & Neck Relief | Nandini Spa',
    description: 'Classic Swedish massage in Pune at Nandini Spa Hadapsar. Long rhythmic effleurage, neck & shoulder decompression & desk fatigue relief from ₹2,499. Book today!',
    h1: 'Classic Swedish Massage in Pune — Stress Recovery & Muscular Decompression',
    ogImage: '/nandini-spa-og.jpg',
    robots: 'index, follow',
    summary: 'Classical European bodywork utilizing long gliding effleurage and petrissage kneading to release trapezius stiffness, desk worker tension, and improve venous blood return in Hadapsar, Pune.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Swedish Massage Pune', path: '/swedish-massage' },
    ],
    faqs: [
      {
        q: 'What is Swedish massage, and what does the therapy entail at Nandini Spa Pune?',
        a: 'Swedish massage is the classical European gold standard for full-body relaxation using long, flowing gliding strokes (effleurage), muscle kneading (petrissage), and gentle friction to improve venous circulation and melt stress.',
      },
      {
        q: 'Is Swedish massage effective for neck, shoulder, and desk fatigue?',
        a: 'Yes. Our Swedish protocol pays dedicated attention to the upper trapezius, levator scapulae, and cervical spine to ease computer posture strain.',
      },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Swedish Massage in Pune',
        description: 'Classic Swedish massage in Pune at Nandini Spa Hadapsar. Long rhythmic effleurage, neck & shoulder decompression from ₹2,499.',
        url: `${BASE_URL}/swedish-massage`,
        provider: {
          '@type': 'DaySpa',
          name: 'Nandini Spa',
          url: `${BASE_URL}/`,
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Pune',
        },
        offers: {
          '@type': 'Offer',
          price: '2499',
          priceCurrency: 'INR',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Swedish Massage Pune', item: `${BASE_URL}/swedish-massage` },
        ],
      },
    ],
  },
  {
    path: '/aromatherapy-massage',
    outputPath: path.join(distDir, 'aromatherapy-massage', 'index.html'),
    title: 'Aromatherapy Massage in Pune | Organic Essential Oil Spa',
    description: 'Restore calm with aromatherapy massage in Pune at Nandini Spa Hadapsar. Pure lavender, eucalyptus & chamomile essential oils for stress & sleep from ₹2,399.',
    h1: 'Therapeutic Aromatherapy Massage in Pune — Organic Botanical Healing',
    ogImage: '/nandini-spa-og.jpg',
    robots: 'index, follow',
    summary: 'Gentle rhythmic bodywork combined with single-origin botanical essential oils to soothe the central nervous system, induce restorative sleep, and hydrate climate-exposed skin in Hadapsar, Pune.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Aromatherapy Massage Pune', path: '/aromatherapy-massage' },
    ],
    faqs: [
      {
        q: 'What is aromatherapy massage at Nandini Spa Pune?',
        a: 'Aromatherapy massage combines gentle, rhythmic Swedish effleurage strokes with pure, therapeutic-grade botanical essential oils to calm the nervous system and promote restorative cellular relaxation.',
      },
      {
        q: 'Which essential oils are used during the session in Hadapsar?',
        a: 'We use 100% single-origin French lavender, Australian eucalyptus, Himalayan vetiver, and Roman chamomile in cold-pressed sweet almond or jojoba carrier oils.',
      },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Aromatherapy Massage in Pune',
        description: 'Restore calm with aromatherapy massage in Pune at Nandini Spa Hadapsar. Pure lavender, eucalyptus & chamomile essential oils from ₹2,399.',
        url: `${BASE_URL}/aromatherapy-massage`,
        provider: {
          '@type': 'DaySpa',
          name: 'Nandini Spa',
          url: `${BASE_URL}/`,
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Pune',
        },
        offers: {
          '@type': 'Offer',
          price: '2399',
          priceCurrency: 'INR',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Aromatherapy Massage Pune', item: `${BASE_URL}/aromatherapy-massage` },
        ],
      },
    ],
  },
  {
    path: '/booking',
    outputPath: path.join(distDir, 'booking', 'index.html'),
    title: 'Book Spa Appointment in Pune | Nandini Spa Online Reservation',
    description: 'Reserve your spa and massage appointment online at Nandini Spa Pune. Choose your preferred therapy, date, and time slot. Fast concierge confirmation via call or WhatsApp.',
    h1: 'Reserve Your Spa Sanctuary Appointment in Pune',
    ogImage: '/nandini-logo-horizontal.png',
    robots: 'index, follow',
    summary: 'Online reservation intake for restorative bodywork, couples suites, and Ayurvedic rituals at Nandini Spa Pune.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Book Appointment', path: '/booking' },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Book Spa Appointment in Pune | Nandini Spa Online Reservation',
        url: `${BASE_URL}/booking`,
        description: 'Online reservation intake for restorative bodywork, couples suites, and Ayurvedic rituals at Nandini Spa Pune.',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Book Appointment', item: `${BASE_URL}/booking` },
        ],
      },
    ],
  },
  {
    path: '/gallery',
    outputPath: path.join(distDir, 'gallery', 'index.html'),
    title: 'Sanctuary Photo Gallery | Nandini Spa Pune Treatment Suites',
    description: 'Tour Nandini Spa Pune through our photo gallery. Explore private luxury suites, ensuite rainfall showers, basalt stone rituals & botanical spa amenities.',
    h1: 'Visual Tour of Nandini Spa Sanctuary in Pune',
    ogImage: '/nandini-spa-og.jpg',
    robots: 'index, follow',
    summary: 'Photographic tour of Nandini Spa treatment rooms, private hydro suites, volcanic basalt stones, and organic botanicals.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Sanctuary Gallery', path: '/gallery' },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Sanctuary Gallery', item: `${BASE_URL}/gallery` },
        ],
      },
    ],
  },
  {
    path: '/contact',
    outputPath: path.join(distDir, 'contact', 'index.html'),
    title: 'Contact Nandini Spa Pune | Location, Directions & Phone',
    description: 'Contact Nandini Spa at Rohan Plaza, Hadapsar, Pune. Open daily 9 AM – 10 PM. Call +91 90604 33848, email sannybhai0088@gmail.com, or get Google Maps directions!',
    h1: 'Contact Nandini Spa — Official Pune Location & Concierge',
    ogImage: '/nandini-spa-og.jpg',
    robots: 'index, follow',
    summary: 'Official contact and location directory for Nandini Spa at Rohan Plaza, C 301, DP Rd, above Aarambh Banquet Hall, Sade Satra Nali, Hadapsar, Pune, Maharashtra 411028.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact & Location', path: '/contact' },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact Nandini Spa Pune',
        url: `${BASE_URL}/contact`,
        mainEntity: {
          '@type': 'DaySpa',
          name: 'Nandini Spa',
          telephone: NAP_DETAILS.phoneTel,
          email: NAP_DETAILS.email,
          address: {
            '@type': 'PostalAddress',
            streetAddress: NAP_DETAILS.streetAddress,
            addressLocality: NAP_DETAILS.addressLocality,
            addressRegion: NAP_DETAILS.addressRegion,
            postalCode: NAP_DETAILS.postalCode,
            addressCountry: NAP_DETAILS.country,
          },
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Contact & Location', item: `${BASE_URL}/contact` },
        ],
      },
    ],
  },
  {
    path: '/privacy-policy',
    outputPath: path.join(distDir, 'privacy-policy', 'index.html'),
    title: 'Privacy Policy | Nandini Spa Pune',
    description: 'Read the privacy policy for Nandini Spa Pune. Learn how we handle guest inquiries, appointment details, website cookies, and personal data securely.',
    h1: 'Privacy Policy & Guest Data Protection',
    ogImage: '/nandini-logo-horizontal.png',
    robots: 'index, follow',
    summary: 'Our data protection commitment regarding guest reservations, contact information, and website analytics.',
  },
  {
    path: '/terms',
    outputPath: path.join(distDir, 'terms', 'index.html'),
    title: 'Terms & Sanctuary Etiquette | Nandini Spa Pune',
    description: 'Review the terms of service, appointment cancellation policies, health contraindications, and sanctuary etiquette for Nandini Spa in Pune.',
    h1: 'Terms of Service & Sanctuary Guidelines',
    ogImage: '/nandini-logo-horizontal.png',
    robots: 'index, follow',
    summary: 'Sanctuary etiquette, arrival recommendations, cancellation guidelines, and health contraindication policies.',
  },
  {
    path: '/404',
    outputPath: path.join(distDir, '404.html'),
    title: 'Page Not Found (404) | Nandini Spa Pune',
    description: 'The page you requested could not be found. Explore our therapeutic spa treatments, full body massage options, or contact our concierge in Pune.',
    h1: '404 — Sanctuary Pathway Not Found',
    ogImage: '/nandini-logo-horizontal.png',
    robots: 'noindex, follow',
    summary: 'The requested route could not be found. Return to our sanctuary homepage or browse our treatments.',
  },
];

console.log(`Prerendering static SEO HTML files for ${routes.length} routes with canonical domain ${BASE_URL}...`);

for (const route of routes) {
  const canonicalUrl = `${BASE_URL}${route.path === '/' ? '/' : route.path}`;
  const outDir = path.dirname(route.outputPath);
  
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  let html = templateHtml;

  // 1. Replace Title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${route.title}</title>`);

  // 2. Replace Description
  html = html.replace(/<meta\s+name=["']description["']\s+content=["'].*?["']\s*\/?>/i, `<meta name="description" content="${route.description}" />`);

  // 3. Replace Canonical Link
  html = html.replace(/<link\s+rel=["']canonical["']\s+href=["'].*?["']\s*\/?>/i, `<link rel="canonical" href="${canonicalUrl}" />`);

  // 4. Replace Robots Meta
  html = html.replace(/<meta\s+name=["']robots["']\s+content=["'].*?["']\s*\/?>/i, `<meta name="robots" content="${route.robots}" />`);

  // 5. Replace Open Graph Tags
  html = html.replace(/<meta\s+property=["']og:title["']\s+content=["'].*?["']\s*\/?>/i, `<meta property="og:title" content="${route.title}" />`);
  html = html.replace(/<meta\s+property=["']og:description["']\s+content=["'].*?["']\s*\/?>/i, `<meta property="og:description" content="${route.description}" />`);
  html = html.replace(/<meta\s+property=["']og:url["']\s+content=["'].*?["']\s*\/?>/i, `<meta property="og:url" content="${canonicalUrl}" />`);
  if (route.ogImage) {
    const fullImg = `${BASE_URL}${route.ogImage.startsWith('/') ? '' : '/'}${route.ogImage}`;
    html = html.replace(/<meta\s+property=["']og:image["']\s+content=["'].*?["']\s*\/?>/i, `<meta property="og:image" content="${fullImg}" />`);
    html = html.replace(/<meta\s+name=["']twitter:image["']\s+content=["'].*?["']\s*\/?>/i, `<meta name="twitter:image" content="${fullImg}" />`);
  }

  // 6. Replace Twitter Tags
  html = html.replace(/<meta\s+name=["']twitter:title["']\s+content=["'].*?["']\s*\/?>/i, `<meta name="twitter:title" content="${route.title}" />`);
  html = html.replace(/<meta\s+name=["']twitter:description["']\s+content=["'].*?["']\s*\/?>/i, `<meta name="twitter:description" content="${route.description}" />`);

  // 7. Inject Route-Specific Schema.org JSON-LD if provided
  if (route.structuredData) {
    const payload = Array.isArray(route.structuredData)
      ? { '@context': 'https://schema.org', '@graph': route.structuredData }
      : route.structuredData;
    const jsonLdScript = `<script id="schema-org-jsonld" type="application/ld+json">\n${JSON.stringify(payload, null, 2)}\n    </script>`;
    html = html.replace(/<script(?:\s+id=["']schema-org-jsonld["'])?\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>/i, jsonLdScript);
  }

  // 8. Inject Rich Semantic Crawlable Route Content into <div id="root">
  const breadcrumbHtml = route.breadcrumbs
    ? `<nav aria-label="Breadcrumb" style="font-size:12px; margin-bottom:16px;">
        ${route.breadcrumbs.map((b, i) => i === route.breadcrumbs.length - 1 ? `<span>${b.name}</span>` : `<a href="${b.path}" style="color:#7A9988; text-decoration:none;">${b.name}</a> · `).join('')}
       </nav>`
    : '';

  const faqHtml = route.faqs && route.faqs.length
    ? `<section style="margin-top:30px;">
        <h3>Frequently Asked Questions in Pune</h3>
        ${route.faqs.map(f => `<div style="margin-bottom:16px;"><p><strong>Q: ${f.q}</strong></p><p>A: ${f.a}</p></div>`).join('')}
       </section>`
    : '';

  const semanticBlock = `
    <div id="root">
      <!-- Prerendered Semantic HTML Content for Search Engine Crawlers & Fast Initial Paint -->
      <header style="background:#201C17; color:#FAF7F2; padding:24px 20px; text-align:center;">
        <h1>${route.h1}</h1>
        <p>Nandini Spa — ${NAP_DETAILS.streetAddress}, ${NAP_DETAILS.addressLocality}, ${NAP_DETAILS.addressRegion} ${NAP_DETAILS.postalCode} · Phone: <a href="tel:${NAP_DETAILS.phoneTel}" style="color:#ECE4D8;">${NAP_DETAILS.phone}</a> · ${NAP_DETAILS.hours}</p>
        <nav style="margin-top:14px; font-size:13px;">
          <a href="/" style="color:#7A9988; margin:0 8px;">Home</a>
          <a href="/about" style="color:#7A9988; margin:0 8px;">About Us</a>
          <a href="/services" style="color:#7A9988; margin:0 8px;">Services</a>
          <a href="/massage-centre-mp-nagar" style="color:#7A9988; margin:0 8px;">Hadapsar Centre</a>
          <a href="/full-body-massage" style="color:#7A9988; margin:0 8px;">Full Body Massage</a>
          <a href="/couple-spa" style="color:#7A9988; margin:0 8px;">Couple Spa</a>
          <a href="/swedish-massage" style="color:#7A9988; margin:0 8px;">Swedish Massage</a>
          <a href="/aromatherapy-massage" style="color:#7A9988; margin:0 8px;">Aromatherapy</a>
          <a href="/luxury-spa" style="color:#7A9988; margin:0 8px;">Luxury Spa</a>
          <a href="/thai-massage" style="color:#7A9988; margin:0 8px;">Thai Massage</a>
          <a href="/gallery" style="color:#7A9988; margin:0 8px;">Gallery</a>
          <a href="/contact" style="color:#7A9988; margin:0 8px;">Contact</a>
          <a href="/booking" style="color:#7A9988; margin:0 8px; font-weight:bold;">Book Appointment</a>
        </nav>
      </header>
      <main style="padding:40px 20px; max-width:850px; margin:0 auto; font-family:sans-serif; line-height:1.7; color:#28231D;">
        ${breadcrumbHtml}
        <h2>${route.title}</h2>
        <p>${route.summary}</p>
        <div style="background:#F3EFE6; padding:20px; border-radius:8px; margin:24px 0;">
          <h3 style="margin-top:0;">Sanctuary Location & Contact Information</h3>
          <p><strong>Address:</strong> ${NAP_DETAILS.streetAddress}, ${NAP_DETAILS.addressLocality}, ${NAP_DETAILS.addressRegion} ${NAP_DETAILS.postalCode}</p>
          <p><strong>Phone / Reservations:</strong> <a href="tel:${NAP_DETAILS.phoneTel}">${NAP_DETAILS.phone}</a></p>
          <p><strong>Email:</strong> <a href="mailto:${NAP_DETAILS.email}">${NAP_DETAILS.email}</a></p>
          <p><strong>Operating Hours:</strong> ${NAP_DETAILS.hours}</p>
          <p><a href="/booking" style="background:#446353; color:#fff; padding:10px 18px; text-decoration:none; display:inline-block; border-radius:4px; font-weight:bold; margin-top:8px;">Reserve Online Appointment</a></p>
        </div>
        ${faqHtml}
      </main>
      <noscript>
        <div style="text-align:center; padding:16px; font-size:12px; color:#685F53;">
          For full interactive booking and visual features, JavaScript is recommended.
        </div>
      </noscript>
    </div>
  `;

  html = html.replace(/<div id=["']root["']>[\s\S]*?<\/div>/i, semanticBlock);

  fs.writeFileSync(route.outputPath, html, 'utf8');
  console.log(`✓ Prerendered: ${route.path} -> ${path.relative(rootDir, route.outputPath)}`);

  // For cleanUrls compatibility: also create `route.html` if it's a subroute
  if (route.path !== '/' && route.path !== '/404') {
    const cleanHtmlPath = path.join(distDir, `${route.path.replace(/^\//, '')}.html`);
    fs.writeFileSync(cleanHtmlPath, html, 'utf8');
  }
}

// Automatically generate valid Sitemap 0.9 XML from the single source of truth `routes`
const SITEMAP_META = {
  '/': { changefreq: 'weekly', priority: '1.0', sourceFile: 'src/pages/HomePage.tsx' },
  '/services': { changefreq: 'weekly', priority: '0.9', sourceFile: 'src/pages/ServicesPage.tsx' },
  '/massage-centre-mp-nagar': { changefreq: 'weekly', priority: '0.9', sourceFile: 'src/pages/MassageCentreMpNagarPage.tsx' },
  '/full-body-massage': { changefreq: 'weekly', priority: '0.9', sourceFile: 'src/pages/FullBodyMassagePage.tsx' },
  '/couple-spa': { changefreq: 'weekly', priority: '0.9', sourceFile: 'src/pages/CoupleSpaPage.tsx' },
  '/swedish-massage': { changefreq: 'weekly', priority: '0.9', sourceFile: 'src/pages/SwedishMassagePage.tsx' },
  '/aromatherapy-massage': { changefreq: 'weekly', priority: '0.9', sourceFile: 'src/pages/AromatherapyMassagePage.tsx' },
  '/luxury-spa': { changefreq: 'weekly', priority: '0.9', sourceFile: 'src/pages/LuxurySpaPage.tsx' },
  '/thai-massage': { changefreq: 'weekly', priority: '0.9', sourceFile: 'src/pages/ThaiMassagePage.tsx' },
  '/booking': { changefreq: 'weekly', priority: '0.8', sourceFile: 'src/pages/BookingPage.tsx' },
  '/about': { changefreq: 'monthly', priority: '0.8', sourceFile: 'src/pages/AboutPage.tsx' },
  '/contact': { changefreq: 'monthly', priority: '0.8', sourceFile: 'src/pages/ContactPage.tsx' },
  '/gallery': { changefreq: 'monthly', priority: '0.7', sourceFile: 'src/pages/GalleryPage.tsx' },
  '/privacy-policy': { changefreq: 'yearly', priority: '0.5', sourceFile: 'src/pages/PrivacyPolicyPage.tsx' },
  '/terms': { changefreq: 'yearly', priority: '0.5', sourceFile: 'src/pages/TermsPage.tsx' },
};

const escapeXml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const getLastModDate = (sourceFile) => {
  const today = new Date().toISOString().split('T')[0];
  const candidateFiles = [sourceFile, 'src/data/seoData.ts', 'src/config/business.ts'].filter(Boolean);
  let latestMs = 0;

  for (const rel of candidateFiles) {
    const abs = path.join(rootDir, rel);
    if (fs.existsSync(abs)) {
      const mtimeMs = fs.statSync(abs).mtimeMs;
      if (mtimeMs > latestMs) latestMs = mtimeMs;
    }
  }

  if (!latestMs) return today;
  const isoDate = new Date(latestMs).toISOString().split('T')[0];
  return isoDate <= today ? isoDate : today;
};

const generateSitemapXml = (routeList) => {
  const seen = new Set();
  const entries = [];

  for (const route of routeList) {
    if (route.robots && route.robots.toLowerCase().includes('noindex')) continue;
    const loc = `${BASE_URL}${route.path === '/' ? '/' : route.path}`;
    if (seen.has(loc)) continue;
    seen.add(loc);

    const meta = SITEMAP_META[route.path] || { changefreq: 'monthly', priority: '0.7' };
    const lastmod = getLastModDate(meta.sourceFile);
    entries.push(
      [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${meta.changefreq}</changefreq>`,
        `    <priority>${meta.priority}</priority>`,
        '  </url>',
      ].join('\n')
    );
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
};

const publicSitemap = path.join(rootDir, 'public', 'sitemap.xml');
const distSitemap = path.join(distDir, 'sitemap.xml');
const generatedSitemapXml = generateSitemapXml(routes);
fs.writeFileSync(publicSitemap, generatedSitemapXml, 'utf8');
fs.writeFileSync(distSitemap, generatedSitemapXml, 'utf8');
const sitemapCount = (generatedSitemapXml.match(/<url>/g) || []).length;
console.log(`✓ Generated sitemap.xml with ${sitemapCount} canonical URLs for ${BASE_URL}`);

const publicRobots = path.join(rootDir, 'public', 'robots.txt');
const distRobots = path.join(distDir, 'robots.txt');
if (fs.existsSync(publicRobots)) {
  fs.copyFileSync(publicRobots, distRobots);
  console.log('✓ Copied robots.txt to dist/robots.txt');
}

console.log('Static SEO prerendering complete.');
