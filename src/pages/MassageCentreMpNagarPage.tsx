import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageSquare, Calendar, Clock, Navigation, ExternalLink, ShieldCheck, Award, Heart, CheckCircle2, Droplets, Sparkles } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { SEOHead } from '../components/SEOHead';
import { ROUTE_SEO, generateLocalBusinessSchema, generateFAQSchema, generateBreadcrumbsSchema, getProductionBaseUrl } from '../data/seoData';
import { GoogleMapsEmbed } from '../components/GoogleMapsEmbed';
import { trackBookingTrigger, trackPhoneClick, trackWhatsAppClick, trackDirectionsClick } from '../utils/analytics';
import { SPA_SERVICES, SpaService } from '../data/spaData';

interface MassageCentreMpNagarPageProps {
  onOpenBooking: (serviceId?: string) => void;
  onSelectService?: (service: SpaService) => void;
}

export const MassageCentreMpNagarPage: React.FC<MassageCentreMpNagarPageProps> = ({
  onOpenBooking,
}) => {
  const baseUrl = getProductionBaseUrl();
  const seo = ROUTE_SEO.massageCentreMpNagar;

  const faqs = [
    {
      q: 'Where is Nandini Spa located in Hadapsar, Pune?',
      a: 'Nandini Spa is situated at Rohan Plaza, C 301, DP Rd, above Aarambh Banquet Hall, Sade Satra Nali, Hadapsar, Pune, Maharashtra 411028. We are easily accessible near Umang Hospital and Amanora Park.',
    },
    {
      q: 'What are the operating hours of Nandini Spa in Hadapsar?',
      a: 'Nandini Spa is open daily from 9:00 AM to 10:00 PM Monday through Sunday. Whether you need a morning reset before business meetings or an evening decompression, our sanctuary is prepared for your visit.',
    },
    {
      q: 'What types of massage and spa services are offered at the Hadapsar branch?',
      a: 'Our Hadapsar sanctuary offers therapeutic Full Body Massage (Deep Tissue, Swedish, Balinese), luxury Couple Spa VIP dual suites, authentic Traditional Thai Yoga Massage, warm Volcanic Basalt Stone therapy, Ayurvedic Shirodhara & Abhyanga rituals, and organic botanical facials.',
    },
    {
      q: 'Is parking available for guests visiting Nandini Spa in Hadapsar?',
      a: 'Yes, convenient vehicle parking and drop-off spaces are readily available for all sanctuary guests, ensuring effortless arrival from anywhere in Pune.',
    },
    {
      q: 'What landmark is Nandini Spa located near in Sade Satra Nali, Hadapsar?',
      a: 'Nandini Spa is located in Rohan Plaza (Unit C 301) on DP Road, directly above Aarambh Banquet Hall in Sade Satra Nali, Hadapsar, Pune, near Umang Hospital and behind Amanora Park.',
    },
    {
      q: 'How do I book an appointment or get directions to Nandini Spa Hadapsar?',
      a: 'You can book online through our website, call our concierge desk at +91 90604 33848, message on WhatsApp, or click "Get Directions" to navigate directly via Google Maps.',
    },
  ];

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Massage Centre Hadapsar', path: '/massage-centre-mp-nagar' },
  ];

  const localHighlights = [
    {
      title: 'Above Aarambh Banquet Hall',
      desc: 'Easy-to-find location at Rohan Plaza, C 301, DP Road in Sade Satra Nali, Hadapsar, Pune.',
    },
    {
      title: 'Centrally Positioned in Hadapsar',
      desc: 'Situated at Rohan Plaza, C 301, DP Rd, above Aarambh Banquet Hall, Sade Satra Nali, Hadapsar, Pune, Maharashtra 411028.',
    },
    {
      title: 'Open Daily (9:00 AM – 10:00 PM)',
      desc: 'Welcoming guests Monday through Sunday with private ensuite rainfall showers and freshly sanitized suites.',
    },
    {
      title: 'Certified Master Therapists',
      desc: 'Every session is conducted by certified kinesiologists trained in anatomical trigger-points, never untrained staff.',
    },
  ];

  const structuredData = [
    generateLocalBusinessSchema(baseUrl),
    generateFAQSchema(faqs),
    generateBreadcrumbsSchema(baseUrl, breadcrumbs),
  ];

  const featuredTreatments = SPA_SERVICES.slice(0, 4);

  return (
    <div className="w-full bg-[#FAF7F2]">
      <SEOHead config={seo} structuredData={structuredData} />

      {/* Hero Section */}
      <section className="bg-[#201C17] text-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#332D26]">
        <div className="max-w-5xl mx-auto text-center">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center justify-center gap-2 text-xs text-[#C5BBAF]">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#7A9988] font-medium">Massage Centre in Hadapsar</span>
          </nav>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2E2822] text-[#7A9988] text-xs font-semibold uppercase tracking-widest mb-4 border border-[#3E362E]">
            <MapPin className="w-3.5 h-3.5 text-[#7A9988]" />
            <span>Sade Satra Nali, Hadapsar, Pune</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-[#FAF7F2] leading-tight">
            Premier Massage Centre in Hadapsar, Pune
          </h1>

          <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#ECE4D8] font-light max-w-3xl mx-auto leading-relaxed">
            Welcome to <strong>Nandini Spa</strong>, Pune’s highest-rated sanctuary for certified bodywork and therapeutic massage in Hadapsar. 
            Located at Rohan Plaza above Aarambh Banquet Hall, we offer private luxury suites, ensuite rainfall showers, 
            and authentic anatomical therapies designed for genuine physical renewal.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={() => {
                trackBookingTrigger(undefined, 'mp_nagar_hero');
                onOpenBooking();
              }}
              className="w-full sm:w-auto px-7 py-3.5 bg-[#446353] hover:bg-[#365143] text-white text-xs font-semibold uppercase tracking-wider rounded-sm transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment Online</span>
            </button>

            {BUSINESS_CONFIG.phone && (
              <a
                href={`tel:${BUSINESS_CONFIG.phone.replace(/[^0-9+]/g, '')}`}
                onClick={() => trackPhoneClick('mp_nagar_hero', BUSINESS_CONFIG.phone!)}
                className="w-full sm:w-auto px-6 py-3.5 border border-[#ECE4D8] hover:border-white text-[#FAF7F2] hover:text-white text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#7A9988]" />
                <span>Call {BUSINESS_CONFIG.phone}</span>
              </a>
            )}

            <a
              href={BUSINESS_CONFIG.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackDirectionsClick('mp_nagar_hero')}
              className="w-full sm:w-auto px-6 py-3.5 bg-[#2E2822] hover:bg-[#3E362E] text-white border border-[#3E362E] text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors flex items-center justify-center gap-2"
            >
              <Navigation className="w-4 h-4 text-[#7A9988]" />
              <span>Google Maps Directions</span>
            </a>
          </div>
        </div>
      </section>

      {/* Local Landmark Proximity Bento */}
      <section className="py-8 bg-[#F3EFE6] border-b border-[#E3DACD] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-3">
            <MapPin className="w-6 h-6 text-[#446353] mx-auto mb-1.5" />
            <div className="text-xs font-semibold text-[#28231D]">Sade Satra Nali, Hadapsar</div>
            <div className="text-[11px] text-[#685F53]">Rohan Plaza, C 301, DP Rd</div>
          </div>
          <div className="p-3">
            <Navigation className="w-6 h-6 text-[#446353] mx-auto mb-1.5" />
            <div className="text-xs font-semibold text-[#28231D]">Above Aarambh Banquet Hall</div>
            <div className="text-[11px] text-[#685F53]">Easy access from Amanora Park</div>
          </div>
          <div className="p-3">
            <Clock className="w-6 h-6 text-[#446353] mx-auto mb-1.5" />
            <div className="text-xs font-semibold text-[#28231D]">Open Daily (9 AM – 10 PM)</div>
            <div className="text-[11px] text-[#685F53]">Monday through Sunday service</div>
          </div>
          <div className="p-3">
            <ShieldCheck className="w-6 h-6 text-[#446353] mx-auto mb-1.5" />
            <div className="text-xs font-semibold text-[#28231D]">100% Suite Privacy</div>
            <div className="text-[11px] text-[#685F53]">Ensuite rainfall shower & autoclaved linens</div>
          </div>
        </div>
      </section>

      {/* Why Choose Nandini Spa in Hadapsar */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#446353]">
              Pune Local Landmark Authority
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#28231D] font-normal tracking-tight leading-tight">
              Why Nandini Spa is the Top-Ranked Massage Centre in Hadapsar
            </h2>
            <p className="text-sm sm:text-base text-[#685F53] leading-relaxed">
              Hadapsar is one of Pune’s most vibrant residential and commercial hubs. 
              Between long corporate work hours, commuting, and busy schedules, physical exhaustion accumulates rapidly. 
              <strong>Nandini Spa</strong> was established in Hadapsar to provide an accessible, world-class sanctuary where guests can decompress in complete peace.
            </p>
            <p className="text-sm sm:text-base text-[#685F53] leading-relaxed">
              Unlike generic massage parlours, Nandini Spa upholds strict hospital-grade hygiene, verified master practitioners, 
              single-origin botanical oils, and private en-suite rainfall showers in every room. 
              Whether you are a local resident of Hadapsar, Sade Satra Nali, Keshav Nagar, or Amanora Park, 
              our concierge delivers discreet, professional care throughout the day.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {localHighlights.map((hl, i) => (
                <div key={i} className="p-4 rounded-lg bg-white border border-[#E3DACD] shadow-xs">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle2 className="w-4 h-4 text-[#446353]" />
                    <span className="text-xs font-semibold text-[#28231D]">{hl.title}</span>
                  </div>
                  <p className="text-xs text-[#685F53] leading-relaxed">{hl.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-xl border border-[#E3DACD] shadow-xs">
            <h3 className="font-serif text-2xl font-normal text-[#28231D] mb-4">
              Sanctuary NAP & Quick Contact
            </h3>
            <div className="space-y-4 text-xs sm:text-sm text-[#685F53]">
              <div>
                <span className="font-semibold text-[#28231D] block">Business Name:</span>
                <span>Nandini Spa</span>
              </div>
              <div>
                <span className="font-semibold text-[#28231D] block">Sanctuary Address:</span>
                <span>{BUSINESS_CONFIG.streetAddressPlaceholder}</span>
              </div>
              <div>
                <span className="font-semibold text-[#28231D] block">Landmark:</span>
                <span>Above Aarambh Banquet Hall, DP Road</span>
              </div>
              <div>
                <span className="font-semibold text-[#28231D] block">Geo Coordinates:</span>
                <span>{BUSINESS_CONFIG.maps.latitude.toFixed(4)}° N, {BUSINESS_CONFIG.maps.longitude.toFixed(4)}° E</span>
              </div>
              <div>
                <span className="font-semibold text-[#28231D] block">Operating Hours:</span>
                <span className="text-[#446353] font-semibold">Open Daily: 9:00 AM – 10:00 PM (Monday – Sunday)</span>
              </div>
              <div>
                <span className="font-semibold text-[#28231D] block">Official Email:</span>
                <a href={`mailto:${BUSINESS_CONFIG.email}`} className="text-[#446353] font-semibold hover:underline">
                  {BUSINESS_CONFIG.email}
                </a>
              </div>
              <div>
                <span className="font-semibold text-[#28231D] block">Reservations & Concierge:</span>
                <a href={`tel:${BUSINESS_CONFIG.phone?.replace(/[^0-9+]/g, '')}`} className="text-[#446353] font-semibold hover:underline">
                  {BUSINESS_CONFIG.phone || '+91 90604 33848'}
                </a>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-[#E3DACD] flex flex-col gap-2.5">
              <button
                onClick={() => onOpenBooking()}
                className="w-full py-2.5 bg-[#446353] hover:bg-[#365143] text-white text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors text-center cursor-pointer"
              >
                Book Appointment Online
              </button>
              <a
                href={BUSINESS_CONFIG.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackDirectionsClick('mp_nagar_nap_card')}
                className="w-full py-2.5 border border-[#446353] text-[#446353] hover:bg-[#E7EFEA] text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors text-center"
              >
                Open Google Maps Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Therapies in Hadapsar */}
      <section className="py-16 bg-[#F3EFE6] border-y border-[#E3DACD] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#446353] mb-2">
              Available at Hadapsar Sanctuary
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#28231D] font-normal tracking-tight">
              Popular Spa & Massage Therapies
            </h2>
            <p className="mt-3 text-sm text-[#685F53] leading-relaxed">
              Transparent INR tariffs, certified therapists, and private climate-controlled rooms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTreatments.map((t) => (
              <div key={t.id} className="bg-white rounded-xl p-6 border border-[#E3DACD] shadow-xs flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-semibold text-[#446353] uppercase tracking-wider block mb-1">
                    {t.category}
                  </span>
                  <h3 className="font-serif text-lg font-medium text-[#28231D] mb-2">
                    {t.title}
                  </h3>
                  <p className="text-xs text-[#685F53] leading-relaxed mb-4">
                    {t.shortDesc}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E3DACD] flex items-center justify-between">
                  <div>
                    <span className="text-xs text-[#685F53] block">{t.duration}</span>
                    <span className="font-serif text-base font-bold text-[#28231D]">₹{t.price}</span>
                  </div>
                  <button
                    onClick={() => {
                      trackBookingTrigger(t.id, 'mp_nagar_treatment_card');
                      onOpenBooking(t.id);
                    }}
                    className="px-3.5 py-1.5 bg-[#446353] hover:bg-[#365143] text-white text-xs font-semibold rounded-sm transition-colors cursor-pointer"
                  >
                    Reserve
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#446353] hover:underline"
            >
              <span>View Complete Treatment Menu & Prices</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Local Navigation & Neighborhood Cross-Links */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-xl p-8 border border-[#E3DACD] shadow-xs">
          <h2 className="font-serif text-2xl font-normal text-[#28231D] mb-4">
            Serving Hadapsar & Nearby Pune Localities
          </h2>
          <p className="text-xs sm:text-sm text-[#685F53] leading-relaxed mb-6">
            Nandini Spa in Hadapsar is within easy reach from neighboring areas in East Pune:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-[#FAF7F2] border border-[#E3DACD]">
              <span className="text-xs font-semibold text-[#446353] block mb-1">Exact Building</span>
              <span className="text-sm font-medium text-[#28231D]">Rohan Plaza, C 301</span>
              <p className="text-[11px] text-[#685F53] mt-1">Above Aarambh Banquet Hall, DP Rd.</p>
            </div>
            <div className="p-4 rounded-lg bg-[#FAF7F2] border border-[#E3DACD]">
              <span className="text-xs font-semibold text-[#446353] block mb-1">Neighborhood</span>
              <span className="text-sm font-medium text-[#28231D]">Sade Satra Nali</span>
              <p className="text-[11px] text-[#685F53] mt-1">Near Umang Hospital, Hadapsar.</p>
            </div>
            <div className="p-4 rounded-lg bg-[#FAF7F2] border border-[#E3DACD]">
              <span className="text-xs font-semibold text-[#446353] block mb-1">Nearby Area</span>
              <span className="text-sm font-medium text-[#28231D]">Amanora Park</span>
              <p className="text-[11px] text-[#685F53] mt-1">Convenient access behind Amanora Park.</p>
            </div>
            <div className="p-4 rounded-lg bg-[#FAF7F2] border border-[#E3DACD]">
              <span className="text-xs font-semibold text-[#446353] block mb-1">Nearby Locality</span>
              <span className="text-sm font-medium text-[#28231D]">Keshav Nagar</span>
              <p className="text-[11px] text-[#685F53] mt-1">Direct DP Road connectivity in Hadapsar.</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E3DACD] flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[#685F53]">
              Need specific directions or parking guidance? Call our Hadapsar concierge:
            </span>
            <div className="flex items-center gap-3">
              <a
                href={`tel:${BUSINESS_CONFIG.phone?.replace(/[^0-9+]/g, '')}`}
                onClick={() => trackPhoneClick('mp_nagar_locality_strip', BUSINESS_CONFIG.phone!)}
                className="text-xs font-semibold text-[#446353] hover:underline flex items-center gap-1"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{BUSINESS_CONFIG.phone || '+91 90604 33848'}</span>
              </a>
              <span className="text-[#C5BBAF]">·</span>
              <Link to="/contact" className="text-xs font-semibold text-[#446353] hover:underline">
                Contact Page →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-[#F3EFE6] border-t border-[#E3DACD] px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#446353] mb-2">
              Local Guidance
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#28231D] font-normal tracking-tight">
              Frequently Asked Questions — Hadapsar, Pune
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-5 sm:p-6 rounded-xl border border-[#E3DACD] shadow-xs">
                <h3 className="font-serif text-base sm:text-lg font-medium text-[#28231D] mb-2">
                  {faq.q}
                </h3>
                <p className="text-xs sm:text-sm text-[#685F53] leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Google Maps Section */}
      <section className="py-16 bg-white border-t border-[#E3DACD] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#446353] mb-1">
                Verified Google Business Profile Location
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#28231D] font-normal tracking-tight">
                Google Maps Pin — Nandini Spa Pune
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#685F53] leading-relaxed">
                Use the interactive map below or launch turn-by-turn driving instructions to reach our sanctuary at Rohan Plaza, Sade Satra Nali, Hadapsar, Pune.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={BUSINESS_CONFIG.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackDirectionsClick('mp_nagar_map_section')}
                className="px-5 py-2.5 bg-[#446353] hover:bg-[#365143] text-white text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors flex items-center gap-2 shadow-xs"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Start Navigation</span>
                <ExternalLink className="w-3 h-3 ml-0.5 opacity-80" />
              </a>
            </div>
          </div>
          <GoogleMapsEmbed className="w-full h-96 rounded-xl overflow-hidden shadow-xs border border-[#E3DACD]" />
        </div>
      </section>
    </div>
  );
};
