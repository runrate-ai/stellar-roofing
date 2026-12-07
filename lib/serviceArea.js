// Service area for the Facebook funnel (Brandon, 2026-12-07): Davidson, Sumner,
// Wilson, Rutherford, Williamson, Robertson, Cheatham, Montgomery, Dickson and
// Maury counties. ZIPs outside this list get a polite stop screen and are never
// sent to GHL. ZIPs that straddle a county line are included.
const COUNTY_ZIPS = {
  davidson: ['37011', '37013', '37027', '37072', '37076', '37080', '37115', '37116', '37138', '37189'],
  sumner: ['37022', '37031', '37048', '37066', '37075', '37077', '37119', '37148', '37186', '37188'],
  wilson: ['37071', '37087', '37088', '37090', '37121', '37122', '37136', '37184'],
  rutherford: ['37037', '37060', '37063', '37085', '37086', '37089', '37118', '37127', '37128', '37129', '37130', '37131', '37132', '37133', '37149', '37153', '37167'],
  williamson: ['37014', '37024', '37046', '37062', '37064', '37065', '37067', '37068', '37069', '37135', '37174', '37179'],
  robertson: ['37010', '37032', '37049', '37073', '37141', '37152', '37172'],
  cheatham: ['37015', '37035', '37082', '37143', '37146'],
  montgomery: ['37040', '37041', '37042', '37043', '37044', '37052', '37142', '37171', '37191'],
  dickson: ['37025', '37029', '37036', '37051', '37055', '37056', '37165', '37181', '37187'],
  maury: ['38401', '38402', '38451', '38461', '38474', '38482', '38487'],
};

const ZIPS = new Set(Object.values(COUNTY_ZIPS).flat());

export const SERVICE_COUNTIES = [
  'Davidson', 'Sumner', 'Wilson', 'Rutherford', 'Williamson',
  'Robertson', 'Cheatham', 'Montgomery', 'Dickson', 'Maury',
];

export function inServiceArea(zip) {
  const z = String(zip || '').trim().slice(0, 5);
  if (!/^\d{5}$/.test(z)) return false;
  // 372xx is Nashville proper (Davidson County).
  if (z.startsWith('372')) return true;
  return ZIPS.has(z);
}
