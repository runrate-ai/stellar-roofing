import { NextResponse } from 'next/server';
import { getFunnel } from '../../../lib/funnels';
import { inServiceArea } from '../../../lib/serviceArea';
import { buildUserData, fbcValue, sendMetaEvent } from '../../../lib/metaCapi';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const GHL_API = 'https://services.leadconnectorhq.com';
const GHL_VERSION = '2021-07-28';

const REQUIRED = ['name', 'phone', 'email', 'projectType', 'address', 'zip'];

// Must match the option lists on the GHL custom fields "Project Type" and
// "Project Urgency" exactly, or GHL stores the value blank.
const PROJECT_TYPES = ['Roof Replacement', 'Roof Repair', 'Storm Damage', "I'm Not Sure"];
const TIMELINES = [
  'As soon as possible — Emergency',
  'Within 1 month',
  'Within 1–3 months',
  'Just getting pricing / Planning ahead',
];

// GHL custom field keys (contact.<key>) the funnel fills in.
const ATTRIBUTION_FIELDS = {
  gclid: 'google_click_id',
  // Raw Meta click ID. GHL's Meta Conversion API action maps it (Custom
  // mapping → FBCLID) so Schedule / Purchase events match the ad click.
  fbclid: 'facebook_click_id',
  wbraid: 'wbraid',
  gbraid: 'gbraid',
  utm_source: 'utm_source',
  utm_medium: 'utm_medium',
  utm_campaign: 'utm_campaign',
  utm_term: 'utm_term',
  utm_content: 'utm_content',
};

// Digits only, tolerant of (629) 277-4249 / 629.277.4249 / +1 629 277 4249
function normalizePhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('1')) return digits.slice(1);
  return digits;
}

const clean = (value, max = 500) => String(value || '').trim().slice(0, max);

// Where did a funnel lead come from? Decided by the click ID or UTM the ad
// platform adds to the landing URL, since Meta and Google share the same pages.
const META_SOURCES = ['facebook', 'fb', 'instagram', 'ig', 'meta', 'meta-ads'];
function adSource(body) {
  const utm = clean(body.utm_source, 60).toLowerCase();
  if (clean(body.fbclid) || META_SOURCES.includes(utm)) return 'meta';
  if (clean(body.gclid) || clean(body.wbraid) || clean(body.gbraid) || utm === 'google') return 'google';
  return 'other';
}
const SOURCE_LABEL = { meta: 'Meta Ads', google: 'Google Ads', other: 'Funnel' };
const SOURCE_TAG = { meta: 'meta-lead', google: 'google-ads-lead', other: null };

function splitName(full) {
  const parts = full.split(/\s+/);
  return { firstName: parts[0] || '', lastName: parts.slice(1).join(' ') };
}

async function ghl(path, token, body) {
  const res = await fetch(`${GHL_API}${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      Version: GHL_VERSION,
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 });
  }

  // Bots fill every field; people never see this one.
  if (clean(body.company)) return NextResponse.json({ ok: true });

  const missing = REQUIRED.filter(f => !clean(body[f]));
  if (missing.length) {
    return NextResponse.json(
      { ok: false, error: `Missing required field(s): ${missing.join(', ')}.` },
      { status: 400 }
    );
  }

  const phone = normalizePhone(body.phone);
  if (phone.length !== 10) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a valid 10-digit US phone number.' },
      { status: 400 }
    );
  }

  const token = process.env.GHL_API_TOKEN;
  const locationId = process.env.GHL_LOCATION_ID;
  if (!token || !locationId) {
    // Fail loudly so a missing env var is caught before spend starts, rather
    // than dropping live leads into a void. The form shows the call-us fallback.
    console.error('[funnel-lead] GHL_API_TOKEN / GHL_LOCATION_ID not set; lead was NOT delivered.');
    return NextResponse.json({ ok: false, error: 'Lead routing is not configured.' }, { status: 500 });
  }

  // Two sources share this route: PPC funnel pages (leadSource "funnel") and
  // main-site pages (leadSource "website"), in Nashville or Boise.
  const isWebsite = body.leadSource === 'website';
  const market = body.market === 'boise' ? 'boise' : 'nashville';
  const funnel = isWebsite ? null : getFunnel(clean(body.funnelSlug, 60));
  const pagePath = clean(body.pagePath, 300);
  const message = clean(body.message, 2000);
  const projectType = PROJECT_TYPES.includes(body.projectType) ? body.projectType : "I'm Not Sure";
  const timeline = TIMELINES.includes(body.timeline) ? body.timeline : '';
  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const address = clean(body.address, 200);
  const zip = clean(body.zip, 10);
  const landingPage = clean(body.landingPage, 1000);

  // Qualifying funnels (the Facebook funnel) only accept in-area homeowners.
  // The form stops everyone else before this point; this is the backstop, so
  // a skipped check can never put an out-of-area lead in GHL or in Meta.
  const qualifying = Boolean(funnel?.qualify);
  const homeType = clean(body.homeType, 60);
  const roofAge = clean(body.roofAge, 40);
  if (qualifying) {
    const realPhone = /^[2-9]\d{2}[2-9]\d{6}$/.test(phone);
    const mobileHome = /mobile|manufactured/i.test(homeType);
    if (!inServiceArea(zip) || body.ownsHome !== 'yes' || !homeType || mobileHome || !realPhone) {
      return NextResponse.json({ ok: false, error: 'This request does not qualify.' }, { status: 422 });
    }
  }
  const priceShopper = qualifying && timeline === 'Just getting pricing / Planning ahead';
  // One readable line of the survey answers, saved on the contact (custom
  // field "Roof Information") so GHL workflows can put it in Nate's lead text.
  const surveySummary = qualifying
    ? [
        'Owns the home: yes',
        `Home: ${homeType}`,
        `Roof age: ${roofAge || 'not given'}`,
        `Needs: ${projectType}`,
        timeline && `When: ${timeline}`,
        priceShopper && 'Just getting prices',
        `Texts OK: ${body.smsConsent === true ? 'yes' : 'no, call or email'}`,
      ].filter(Boolean).join(' | ')
    : '';
  // Meta's click and browser IDs: kept on the contact so a later Won deal can
  // be matched back to the ad (GHL's Meta Conversion API action uses facebook_click_id).
  const fbc = clean(fbcValue({ cookie: request.cookies.get('_fbc')?.value, fbclid: clean(body.fbclid, 500) }), 600);
  const fbp = clean(request.cookies.get('_fbp')?.value, 200);
  const metaEventId = /^[A-Za-z0-9-]{8,64}$/.test(String(body.metaEventId || '')) ? body.metaEventId : '';

  const customFields = [
    ...(fbc ? [{ key: 'meta_fbc', field_value: fbc }] : []),
    ...(fbp ? [{ key: 'meta_fbp', field_value: fbp }] : []),
    { key: 'project_type', field_value: projectType },
    ...(message ? [{ key: 'your_message', field_value: message }] : []),
    ...(timeline ? [{ key: 'project_urgency', field_value: timeline }] : []),
    ...(landingPage ? [{ key: 'landing_page', field_value: landingPage }] : []),
    ...(surveySummary ? [{ key: 'roof_information', field_value: surveySummary }] : []),
    ...Object.entries(ATTRIBUTION_FIELDS)
      .filter(([param]) => clean(body[param]))
      .map(([param, key]) => ({ key, field_value: clean(body[param]) })),
  ];

  const contact = {
    locationId,
    ...splitName(name),
    name,
    phone: `+1${phone}`,
    ...(email ? { email } : {}),
    ...(address ? { address1: address } : {}),
    ...(zip ? { postalCode: zip } : {}),
    state: market === 'boise' ? 'ID' : 'TN',
    country: 'US',
    source: isWebsite
      ? `Website – ${pagePath || '/'}`
      : `${SOURCE_LABEL[adSource(body)]} – ${funnel?.adGroup || 'Nashville'}`,
    customFields,
  };
  // Tags are added in a separate call below. Sending `tags` in the upsert
  // replaces every tag an existing contact already has.
  const smsConsent = body.smsConsent === true;
  const tags = [
    ...(isWebsite
      ? ['website-lead', market]
      : [
          'funnel-lead',
          ...(SOURCE_TAG[adSource(body)] ? [SOURCE_TAG[adSource(body)]] : []),
          ...(funnel ? [`funnel-${funnel.slug}`] : []),
          ...(qualifying ? ['fb-funnel-lead', 'qualified'] : []),
          ...(priceShopper ? ['price-shopper'] : []),
        ]),
    ...(smsConsent ? ['sms-consent'] : []),
  ];

  const upsert = await ghl('/contacts/upsert', token, contact);
  const contactId = upsert.data?.contact?.id;
  if (!upsert.ok || !contactId) {
    console.error('[funnel-lead] GHL upsert failed:', upsert.status, JSON.stringify(upsert.data).slice(0, 500));
    return NextResponse.json({ ok: false, error: 'We could not submit your request.' }, { status: 502 });
  }

  const tagged = await ghl(`/contacts/${contactId}/tags`, token, { tags });
  if (!tagged.ok) console.error('[funnel-lead] GHL tagging failed:', tagged.status);

  // A readable summary on the contact, so whoever calls back has the context
  // without opening custom fields. Best effort: the lead already exists.
  const note = [
    isWebsite
      ? `New website lead (${market === 'boise' ? 'Boise' : 'Nashville'}) – ${pagePath || '/'}`
      : `New funnel lead (${SOURCE_LABEL[adSource(body)]}) – ${funnel?.adGroup || 'Nashville'}`,
    `Project: ${projectType}`,
    timeline && `Timeline: ${timeline}`,
    qualifying && `Qualified on the form: owns the home, ${homeType}, roof age ${roofAge || 'not given'}.`,
    (address || zip) && `Property: ${[address, zip].filter(Boolean).join(', ')}`,
    message && `Message: ${message}`,
    landingPage && `Landing page: ${landingPage}`,
    clean(body.gclid) ? 'Came from a Google Ads click (gclid captured).' : '',
    clean(body.fbclid) ? 'Came from a Meta ad click (fbclid captured).' : '',
    !clean(body.gclid) && !clean(body.fbclid) ? 'No ad click ID on this visit (direct, organic, or untagged).' : '',
    smsConsent ? `SMS consent: checked the text-message box on the form (${new Date().toISOString()}).` : 'SMS consent: not given. Do not text; call or email.',
  ].filter(Boolean).join('\n');
  const noted = await ghl(`/contacts/${contactId}/notes`, token, { body: note });
  if (!noted.ok) console.error('[funnel-lead] GHL note failed:', noted.status);

  // Server copy of the Meta Lead (Nashville only; the Meta ads are Nashville
  // only). Same event_id as the browser pixel's Lead, so Meta counts it once.
  // No phone number. Skipped quietly when META_CAPI_TOKEN isn't set, and a
  // Meta failure never affects the lead itself.
  if (market === 'nashville') {
    const { firstName, lastName } = splitName(name);
    await sendMetaEvent({
      event_name: 'Lead',
      event_time: Math.floor(Date.now() / 1000),
      event_id: metaEventId || `lead-${contactId}-${Date.now()}`,
      action_source: 'website',
      event_source_url: landingPage || `https://www.thestellarroofing.com${pagePath || '/'}`,
      user_data: buildUserData({
        email,
        firstName,
        lastName,
        zip,
        state: 'TN',
        externalId: contactId,
        fbc,
        fbp,
        ip: (request.headers.get('x-forwarded-for') || '').split(',')[0].trim(),
        userAgent: request.headers.get('user-agent') || '',
      }),
      custom_data: {
        content_name: isWebsite ? `website-${market}` : (funnel?.slug || 'funnel'),
        content_category: isWebsite ? 'Website' : (funnel?.adGroup || 'Funnel'),
      },
    });
  }

  return NextResponse.json({ ok: true, isNew: Boolean(upsert.data?.new) });
}
