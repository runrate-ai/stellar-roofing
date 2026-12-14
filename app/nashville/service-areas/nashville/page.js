import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, Phone, MapPin } from 'lucide-react';
import Breadcrumbs from '../../../../components/Breadcrumbs';
import CTABanner from '../../../../components/CTABanner';
import FAQ from '../../../../components/FAQ';
import SiteLeadForm from '../../../../components/SiteLeadForm';
import SchemaMarkup from '../../../../components/SchemaMarkup';
import { localBusinessSchema, serviceSchema, faqSchema } from '../../../../lib/schema';
import config from '../../../../lib/config';

const loc = config.locations.nashville;

export const metadata = {
  title: "Roofing Contractor Nashville TN | Davidson County | Stellar Roofing",
  description: "Local roofing contractor serving all of Nashville, TN and Davidson County. Roof replacement, repair, storm & hail damage, free inspections. Call (629) 356-4290.",
  alternates: { canonical: 'https://www.thestellarroofing.com/nashville/service-areas/nashville' },
};

const faqs = [
  { question: "Are you a local Nashville roofing company?", answer: "Yes. Stellar Roofing & Restorations is based at 110 Space Park N in Goodlettsville, just north of Nashville, and serves the greater Middle Tennessee area. We're your neighbors, not a national franchise, and we care about our reputation in this community." },
  { question: "Do you serve all Nashville neighborhoods?", answer: "Yes, we serve all Nashville neighborhoods including East Nashville, Bellevue, Antioch, Madison, Donelson, Green Hills, 12 South, The Nations, Germantown, and more. If you're in Davidson County, we've got you covered." },
  { question: "How quickly can you get to my Nashville home?", answer: "Fill out the short form on this page or call us, and we'll set a time for a free inspection. We answer the phone 24/7, so if you have an active leak or storm damage, call and we'll prioritize it." },
  { question: "Do you offer financing for a new roof?", answer: "Yes. We offer financing options, and our team reviews them with you along with your free written estimate." },
  { question: "Is Stellar Roofing licensed and insured, and is there a warranty?", answer: "Yes. Stellar Roofing & Restorations is licensed, insured and bonded, and every roof replacement comes with a lifetime workmanship warranty. Inspections and written estimates in Nashville are free." },
];

export default function NashvilleAreaPage() {
  const lbSchema = localBusinessSchema('nashville');
  const svcSchema = serviceSchema({ name: "Roofing Services in Nashville, TN", description: "Professional roof replacement, repair, storm damage repair, and inspections in Nashville, TN.", url: "https://www.thestellarroofing.com/nashville/service-areas/nashville", areaServed: "Nashville, TN", phone: loc.phone });

  return (
    <>
      <SchemaMarkup schema={lbSchema} />
      <SchemaMarkup schema={svcSchema} />
      <SchemaMarkup schema={faqSchema(faqs)} />

      <Breadcrumbs items={[{ name: "Goodlettsville", path: "/goodlettsville" }, { name: "Service Areas", path: "/goodlettsville#service-areas" }, { name: "Nashville", path: "/nashville/service-areas/nashville" }]} />

      <section className="relative h-64 md:h-80 flex items-center">
        <Image src="/images/hero.jpg" alt="Roofing company in Nashville, TN" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-primary/75" />
        <div className="relative z-10 px-4 max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-white/80 mb-2"><MapPin size={18} /><span className="font-semibold text-sm">Nashville, TN</span></div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Roofing Company in <span className="text-sky">Nashville, TN</span></h1>
          <p className="text-white/90 text-lg mb-5">Trusted by Nashville homeowners since 2020.</p>
          <a href={`tel:${loc.phoneRaw}`} className="inline-flex items-center gap-2 bg-white hover:bg-white/90 text-primary font-bold px-6 py-3 rounded-lg transition-colors">
            <Phone size={18} /> {loc.phone}
          </a>
        </div>
      </section>

      <section id="estimate-section" className="py-10 px-4 bg-bg-alt">
        <div className="max-w-2xl mx-auto">
          <SiteLeadForm type="quote" title="Get a Free Roofing Estimate in Nashville" />
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Nashville's Trusted Roofing Team</h2>
          <p className="text-text-muted leading-relaxed mb-6">Stellar Roofing &amp; Restorations is proud to be Nashville's local roofing company. Founded in 2020 and led by owner Nate, we've built our reputation one roof at a time throughout Davidson County and the greater Nashville metro area. When you call us, you're talking to a local team that knows Nashville's weather, neighborhoods, and the roofing challenges that come with living in Middle Tennessee.</p>
          <p className="text-text-muted leading-relaxed mb-6">Nashville's climate puts roofs through a real test — hot, humid summers that accelerate shingle wear, significant storm seasons with hail and high winds, and enough winter weather to create problems with older roofing systems. All of that adds up to a city full of homes that need reliable, professional roofing care from people who actually know what they're doing.</p>
          <p className="text-text-muted leading-relaxed mb-8">Nashville has grown dramatically over the past decade. New developments in areas like East Nashville, The Nations, Germantown, and Antioch have brought new homes and new roofing needs. Older neighborhoods like Bellevue, Madison, and Donelson are home to houses with roofs that are 15–25 years old and due for replacement or repair.</p>

          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Roofing Services We Provide in Nashville</h2>
          <ul className="space-y-3 mb-8">
            {config.services.map(s => (
              <li key={s.slug} className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <Link href={`/nashville/services/${s.slug}`} className="font-semibold text-primary hover:text-primary-light transition-colors">{s.name}</Link>
                  <span className="text-text-muted text-sm"> — {s.shortDescription}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABanner heading="Nashville's Roofing Experts Are Ready to Help" subtext="Free inspections, honest estimates, lifetime warranty on every roof we install." phone={loc.phone} phoneRaw={loc.phoneRaw} />
      <FAQ faqs={faqs} heading="Nashville Roofing FAQs" />
    </>
  );
}
