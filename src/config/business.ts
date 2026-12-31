/**
 * Nandini Spa — Centralized Business Configuration
 * =====================================================
 * 
 * Update this file to modify office location, Google Maps integration,
 * contact email, phone status, or sanctuary operating hours.
 * 
 * All site components read directly from this configuration.
 */

export interface BusinessConfig {
  brandName: string;
  brandShort: string;
  tagline: string;
  shortDescription: string;
  siteUrl: string;
  city: string;
  state: string;
  country: string;
  locality?: string;
  zipCode?: string;
  zipFileName: string;
  
  /**
   * Official Brand Logo & Emblem configuration
   */
  logo: {
    horizontalUrl?: string;
    fullUrl: string;
    emblemUrl: string;
    originalUrl: string;
    useFullBadgeInHeader: boolean;
  };

  /**
   * Street address or office suite placeholder.
   */
  streetAddressPlaceholder: string;
  isExactStreetAddressConfigured: boolean;

  /**
   * Official contact email
   */
  email: string;

  /**
   * Business mobile number.
   * NOTE: Keep configurable as the actual phone number is pending client provision.
   */
  phone: string | null;
  phoneDisplayPlaceholder: string;
  isPhoneConfigured: boolean;

  /**
   * WhatsApp integration:
   * Enabled strictly after valid phone number is provided.
   */
  whatsappNumber: string | null;
  isWhatsappConfigured: boolean;


  /**
   * Google Maps Embed & Location Settings
   */
  maps: {
    latitude: number;
    longitude: number;
    zoomLevel: number;
    embedUrl: string;
    placeUrl?: string;
    directionsUrl: string;
    apiKey?: string;
  };

  /**
   * Operating and Appointment Hours
   */
  hours: {
    weekday: string;
    weekend: string;
    notes: string;
  };

  socials: {
    instagram?: string;
    facebook?: string;
    tripadvisor?: string;
  };
}

/**
 * Official Single Source of Truth for Business Location
 */
export const businessLocation = {
  name: "Nandini Spa",
  address: "Rohan Plaza, C 301, DP Rd, above Aarambh Banquet Hall, Sade Satra Nali, Hadapsar, Pune, Maharashtra 411028",
  city: "Pune",
  state: "Maharashtra",
  country: "India",
  postalCode: "411028",
  latitude: 18.5089,
  longitude: 73.9260,
  placeUrl:
    "https://www.google.com/maps/search/?api=1&query=Rohan%20Plaza%2C%20C%20301%2C%20DP%20Rd%2C%20above%20Aarambh%20Banquet%20Hall%2C%20Sade%20Satra%20Nali%2C%20Hadapsar%2C%20Pune%2C%20Maharashtra%20411028",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Rohan+Plaza%2C+C+301%2C+DP+Rd%2C+above+Aarambh+Banquet+Hall%2C+Sade+Satra+Nali%2C+Hadapsar%2C+Pune%2C+Maharashtra+411028",
};

export const BUSINESS_CONFIG: BusinessConfig = {
  brandName: "Nandini Spa",
  brandShort: "Nandini Spa",
  tagline: "Sanctuary of Restorative Spa & Holistic Bodywork",
  shortDescription: "An exquisite restorative wellness and spa sanctuary in Hadapsar, Pune, Maharashtra. Uniting therapeutic deep-tissue bodywork, warm basalt stone care, authentic Ayurvedic rituals, and calming botanical aromatherapy in quiet, climate-controlled suites.",
  siteUrl: typeof import.meta !== "undefined" && import.meta.env?.VITE_SITE_URL ? import.meta.env.VITE_SITE_URL : "https://www.nandinispa.online",
  zipFileName: "nandini-spa-project.zip",
  
  // Official Brand Logo (From user horizontal lockup: media_1793003978134)
  logo: {
    horizontalUrl: "/nandini-logo-horizontal.png",
    fullUrl: "/nandini-logo-horizontal.png",
    emblemUrl: "/nandini-emblem.png",
    originalUrl: "/nandini-logo-horizontal-original.png",
    useFullBadgeInHeader: true,
  },

  // Official Location
  city: businessLocation.city,
  state: businessLocation.state,
  country: businessLocation.country,
  locality: "Sade Satra Nali, Hadapsar",
  zipCode: "411028",
  streetAddressPlaceholder: "Rohan Plaza, C 301, DP Rd, above Aarambh Banquet Hall, Sade Satra Nali, Hadapsar, Pune, Maharashtra 411028",
  isExactStreetAddressConfigured: true,

  // Contact Information
  email: "sannybhai0088@gmail.com",
  
  // Mobile / Phone configuration
  phone: "+91 90604 33848",
  phoneDisplayPlaceholder: "+91 90604 33848",
  isPhoneConfigured: true,

  // WhatsApp configuration
  whatsappNumber: "+91 90604 33848",
  isWhatsappConfigured: true,


  // Google Maps Integration — Official location for Nandini Spa, Hadapsar, Pune
  maps: {
    latitude: businessLocation.latitude,
    longitude: businessLocation.longitude,
    zoomLevel: 16,
    embedUrl: "https://maps.google.com/maps?q=Rohan%20Plaza%2C%20C%20301%2C%20DP%20Rd%2C%20above%20Aarambh%20Banquet%20Hall%2C%20Sade%20Satra%20Nali%2C%20Hadapsar%2C%20Pune%2C%20Maharashtra%20411028&t=&z=16&ie=UTF8&iwloc=B&output=embed",
    placeUrl: businessLocation.placeUrl,
    directionsUrl: businessLocation.directionsUrl,
    apiKey: typeof import.meta !== "undefined" ? import.meta.env?.VITE_GOOGLE_MAPS_API_KEY : undefined,
  },

  // Operating Hours — Verified Daily Schedule
  hours: {
    weekday: "Open Daily: 9:00 AM – 10:00 PM (Monday – Sunday)",
    weekend: "9:00 AM – 10:00 PM",
    notes: "Open daily from 9:00 AM to 10:00 PM. Private suites prepared freshly for every guest. Walk-ins and reservations welcome.",
  },

  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tripadvisor: "https://tripadvisor.com",
  },
};

/**
 * Helper utility to build dynamic map embed URL with marker pin from any address query
 */
export function getGoogleMapsEmbedUrl(query?: string, zoom = 16): string {
  // If no custom query is provided or query matches Nandini Spa, return the verified exact embed URL
  if (!query || query.includes("Nandini") || query.includes("Rohan Plaza") || query.includes("Sade Satra Nali") || query.includes("Hadapsar")) {
    return BUSINESS_CONFIG.maps.embedUrl;
  }

  const apiKey = typeof import.meta !== "undefined" ? import.meta.env?.VITE_GOOGLE_MAPS_API_KEY : undefined;
  const encoded = encodeURIComponent(query);
  
  // If an official Google Maps Platform API key is available, use Maps Embed API Place mode with tracking
  if (apiKey && apiKey.trim()) {
    return `https://www.google.com/maps/embed/v1/place?key=${apiKey.trim()}&q=${encoded}&center=${BUSINESS_CONFIG.maps.latitude},${BUSINESS_CONFIG.maps.longitude}&zoom=${zoom}&solution_id=gmp_git_agentskills_v1`;
  }
  
  // Standard zero-config embed with exact location pin marker
  return `https://maps.google.com/maps?q=${encoded}&t=&z=${zoom}&ie=UTF8&iwloc=B&output=embed`;
}

/**
 * Helper utility to build navigation directions URL pointing to destination
 */
export function getGoogleMapsDirectionsUrl(destinationQuery?: string): string {
  if (!destinationQuery || destinationQuery.includes("Nandini") || destinationQuery.includes("Rohan Plaza") || destinationQuery.includes("Sade Satra Nali") || destinationQuery.includes("Hadapsar") || destinationQuery.includes("Pune")) {
    return businessLocation.directionsUrl;
  }
  const encoded = encodeURIComponent(destinationQuery);
  return `https://www.google.com/maps/dir/?api=1&destination=${encoded}&travelmode=driving`;
}
