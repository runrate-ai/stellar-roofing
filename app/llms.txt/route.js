import config from '../../lib/config';
import blogPosts, { postPath } from '../../lib/blog-posts';

// /llms.txt: a plain-text summary of the business for AI assistants.
// Built from lib/config.js so it never drifts from the site. Confirmed claims only.
export const dynamic = 'force-static';

export function GET() {
  const b = config.business;
  const n = config.locations.nashville;
  const base = b.website;
  const a = n.address;

  const lines = [
    `# ${b.name}`,
    '',
    `> ${b.name} is a roofing contractor based at ${a.street}, ${a.city}, ${a.state} ${a.zip}, serving Goodlettsville, Nashville and Middle Tennessee. Owner: ${b.ownerFullName}. In business since ${b.yearFounded}. Phone: ${n.phone}, answered 24/7.`,
    '',
    '## Key facts',
    `- Legal name: ${b.legalName}`,
    `- Owner: ${b.ownerFullName}, who also does the roof inspections`,
    `- Office: ${a.street}, ${a.city}, ${a.state} ${a.zip}`,
    `- Phone (Goodlettsville / Nashville): ${n.phone}, answered 24 hours a day, 7 days a week`,
    `- Email: ${b.email}`,
    `- Middle Tennessee service area: Goodlettsville, ${n.serviceAreas.map(s => s.city).join(', ')}`,
    `- Services: ${config.services.map(s => s.name).join(', ')}`,
    '- Roof types: asphalt shingle and metal roofs, residential and commercial',
    '- Free roof inspections and free written estimates, with no obligation',
    '- Lifetime workmanship warranty on roof replacements',
    '- Licensed, insured and bonded',
    '- Storm damage: photographs the damage and can meet the insurance adjuster on-site',
    '- Financing options are available; the team reviews them with the written estimate',
    '- Installs Owens Corning® and GAF shingles. Stellar Roofing & Restorations is an independent contractor and is not an affiliate of Owens Corning Roofing and Asphalt, LLC or its affiliated companies, or of GAF.',
    '- Member of the Goodlettsville Area Chamber of Commerce',
    `- Also serves Boise, Idaho and the Treasure Valley: ${config.locations.boise.phone}`,
    '',
    '## Main pages',
    `- [Goodlettsville / Nashville home](${base}${n.hubPath}): services, offers, FAQs and the inspection request form`,
    `- [About](${base}/about): company facts`,
    `- [Free inspection](${base}/free-inspection)`,
    `- [Contact](${base}/contact)`,
    '',
    '## Services (Middle Tennessee)',
    ...config.services.map(s => `- [${s.name}](${base}/${n.slug}/services/${s.slug}): ${s.shortDescription}`),
    '',
    '## Service areas (Middle Tennessee)',
    ...n.serviceAreas.map(s => `- [${s.city}, ${s.state}](${base}/${n.slug}/service-areas/${s.slug})`),
    '',
    '## Guides',
    ...blogPosts.map(p => `- [${p.title}](${base}${postPath(p)})`),
    '',
    '## Profiles',
    ...b.profiles.map(u => `- ${u}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
