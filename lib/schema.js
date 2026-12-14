import config from './config';

const geoData = {
  // Goodlettsville address and pin from the Google Business Profile
  nashville: { latitude: 36.3175373, longitude: -86.7034223, streetAddress: '110 Space Park N', addressLocality: 'Goodlettsville', addressRegion: 'TN', postalCode: '37072', addressCountry: 'US', hasMap: config.locations.nashville.mapCidUrl },
  // No Boise office or Business Profile yet (2026-09-28): Boise is described as
  // a service area with its own phone, and no street address or pin.
  boise: null,
};

export function localBusinessSchema(locationSlug = null) {
  const loc = locationSlug ? config.locations[locationSlug] : null;
  const phone = loc ? loc.phone : config.business.phone;
  const geo = locationSlug ? geoData[locationSlug] : geoData.nashville;
  const areaServed = loc
    ? [...(locationSlug === 'nashville' ? ['Goodlettsville, TN'] : []), ...loc.serviceAreas.map(a => `${a.city}, ${a.state}`)]
    : [
        'Nashville, TN', 'Murfreesboro, TN', 'Clarksville, TN',
        'Franklin, TN', 'Brentwood, TN', 'Boise, ID',
        'Meridian, ID', 'Nampa, ID', 'Eagle, ID', 'Caldwell, ID',
      ];

  return {
    '@context': 'https://schema.org',
    '@type': 'RoofingContractor',
    name: config.business.name,
    legalName: config.business.legalName,
    description: loc ? loc.description : config.business.description,
    telephone: phone,
    email: loc ? loc.email : config.business.email,
    url: locationSlug ? `${config.business.website}${(loc && loc.hubPath) || `/${locationSlug}`}` : config.business.website,
    foundingDate: config.business.yearFounded.toString(),
    founder: { '@type': 'Person', name: config.business.ownerFullName, jobTitle: 'Owner' },
    logo: `${config.business.website}${config.brand.logo.primary}`,
    image: `${config.business.website}${config.seo.defaultOgImage}`,
    // The profiles are the Nashville / Goodlettsville ones; Boise has none yet.
    ...(locationSlug !== 'boise' && { sameAs: config.business.profiles }),
    priceRange: '$$',
    areaServed,
    ...(geo && {
      ...(geo.hasMap && { hasMap: geo.hasMap }),
      address: {
        '@type': 'PostalAddress',
        ...(geo.streetAddress && { streetAddress: geo.streetAddress }),
        addressLocality: geo.addressLocality,
        addressRegion: geo.addressRegion,
        postalCode: geo.postalCode,
        addressCountry: geo.addressCountry,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: geo.latitude,
        longitude: geo.longitude,
      },
    }),
    ...(locationSlug === 'boise'
      ? { openingHours: config.locations.boise.hours.schemaFormat }
      : {
          openingHoursSpecification: [
            { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'], opens: '00:00', closes: '23:59' },
          ],
        }),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Roofing Services',
      itemListElement: config.services.map(s => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name },
      })),
    },
  };
}

export function serviceSchema({ name, description, url, areaServed = 'Nashville, TN', phone = null }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    provider: {
      '@type': 'RoofingContractor',
      name: config.business.name,
      telephone: phone || config.business.phone,
      url: config.business.website,
    },
    areaServed,
    url,
  };
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${config.business.website}${item.path}`,
    })),
  };
}

export function articleSchema({ title, description, path, datePublished, dateModified = datePublished, image = config.seo.defaultOgImage }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    image: `${config.business.website}${image}`,
    datePublished,
    dateModified,
    mainEntityOfPage: `${config.business.website}${path}`,
    author: { '@type': 'Organization', name: config.business.name, url: config.business.website },
    publisher: {
      '@type': 'Organization',
      name: config.business.name,
      logo: { '@type': 'ImageObject', url: `${config.business.website}${config.brand.logo.primary}` },
    },
  };
}
