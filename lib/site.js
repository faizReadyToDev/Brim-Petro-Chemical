// All company details live here. Values marked `placeholder: true` in the UI
// are shown with a dashed highlight until you replace them.
// Replace every PLACEHOLDER value below before the site goes live.

export const company = {
  name: 'Brim Petro Chemical',
  short: 'Brim',
  tagline: 'Petrochemical and industrial chemical trading',
  // PLACEHOLDER: replace the street line with your registered office address
  address: ['Office 000, Business Tower', 'Dubai, United Arab Emirates'],
  city: 'Dubai, United Arab Emirates',
  // PLACEHOLDER: replace with your real contact details
  phone: '+00 000 000 0000',
  email: 'sales@brimpetrochemical.com',
  hours: 'Sunday to Thursday, 9:00 to 18:00',
  // PLACEHOLDER: replace with your trade licence / registration number
  licence: 'Trade licence no. 000000',
};

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#products', label: 'Products' },
  { href: '#industries', label: 'Industries' },
  { href: '#process', label: 'How we work' },
  { href: '#quality', label: 'Quality' },
  { href: '#contact', label: 'Contact' },
];

export const capabilities = [
  {
    title: 'Specification-led sourcing',
    icon: 'clipboard',
    text: 'We start from your grade, application and tolerance limits, then match supply to the spec rather than the other way round.',
  },
  {
    title: 'Documents with every lot',
    icon: 'document',
    text: 'Certificate of analysis, safety data sheet and technical data sheet are shared before you commit to an order.',
  },
  {
    title: 'Packaging to suit your plant',
    icon: 'drum',
    text: 'Drums, IBC totes, bags, flexitanks, ISO tanks or bulk, chosen for how your site receives and stores material.',
  },
  {
    title: 'Delivery coordinated end to end',
    icon: 'route',
    text: 'Incoterms, freight booking, export paperwork and delivery windows managed by one account contact.',
  },
];

export const categories = [
  'Base oils & lubricants',
  'Solvents',
  'Polymers',
  'Glycols & alcohols',
  'Bitumen & waxes',
  'Specialty chemicals',
];

// Line icon shown for each product group (see components/Icon.js).
export const categoryIcons = {
  'Base oils & lubricants': 'drop',
  Solvents: 'flask',
  Polymers: 'pellets',
  'Glycols & alcohols': 'molecule',
  'Bitumen & waxes': 'slab',
  'Specialty chemicals': 'ring',
};

// Indicative product list. Grades and availability are confirmed per enquiry.
export const products = [
  { name: 'Group I base oil', cat: 'Base oils & lubricants', grades: 'SN 150, SN 500, Bright Stock', pack: 'Drum, flexitank, bulk', use: 'Engine oils, industrial lubricants, greases' },
  { name: 'Group II base oil', cat: 'Base oils & lubricants', grades: '70N, 150N, 500N', pack: 'Drum, flexitank, ISO tank', use: 'Passenger car and heavy-duty engine oils' },
  { name: 'Recycled base oil', cat: 'Base oils & lubricants', grades: 'RBO SN 150, SN 500', pack: 'Drum, flexitank', use: 'Industrial lubricants, release agents' },
  { name: 'Toluene', cat: 'Solvents', grades: 'Industrial, nitration', pack: 'Drum, ISO tank', use: 'Paints, adhesives, chemical synthesis' },
  { name: 'Xylene (mixed)', cat: 'Solvents', grades: 'Industrial', pack: 'Drum, ISO tank', use: 'Coatings, printing inks, cleaning' },
  { name: 'Methanol', cat: 'Solvents', grades: 'AA grade, 99.85% min', pack: 'Drum, ISO tank, bulk', use: 'Formaldehyde, biodiesel, antifreeze' },
  { name: 'White spirit / mineral turpentine', cat: 'Solvents', grades: 'Regular, low aromatic', pack: 'Drum, ISO tank', use: 'Paint thinning, degreasing' },
  { name: 'HDPE', cat: 'Polymers', grades: 'Film, blow moulding, injection', pack: '25 kg bags, jumbo bags', use: 'Packaging film, containers, pipes' },
  { name: 'LDPE / LLDPE', cat: 'Polymers', grades: 'Film, extrusion coating', pack: '25 kg bags', use: 'Shrink and stretch film, liners' },
  { name: 'Polypropylene', cat: 'Polymers', grades: 'Homopolymer, raffia, copolymer', pack: '25 kg bags', use: 'Woven sacks, moulded parts, fibres' },
  { name: 'PVC resin', cat: 'Polymers', grades: 'K-57, K-67', pack: '25 kg bags', use: 'Pipes, profiles, cables, flooring' },
  { name: 'Monoethylene glycol (MEG)', cat: 'Glycols & alcohols', grades: 'Fibre grade, industrial', pack: 'Drum, IBC, ISO tank', use: 'Polyester, coolants, antifreeze' },
  { name: 'Diethylene glycol (DEG)', cat: 'Glycols & alcohols', grades: 'Industrial', pack: 'Drum, ISO tank', use: 'Resins, plasticisers, gas dehydration' },
  { name: 'Isopropyl alcohol (IPA)', cat: 'Glycols & alcohols', grades: '99.9%', pack: 'Drum, IBC', use: 'Cleaning, coatings, extraction' },
  { name: 'Bitumen', cat: 'Bitumen & waxes', grades: 'Penetration 60/70, 80/100, VG-30', pack: 'Steel drum, jumbo bag, bulk', use: 'Road construction, waterproofing' },
  { name: 'Paraffin wax', cat: 'Bitumen & waxes', grades: 'Fully refined, semi refined', pack: 'Slabs in bags, pastilles', use: 'Candles, packaging, rubber' },
  { name: 'Petroleum jelly', cat: 'Bitumen & waxes', grades: 'Industrial, cosmetic', pack: 'Drum', use: 'Cosmetics, cable filling, lubrication' },
  { name: 'Linear alkyl benzene (LAB)', cat: 'Specialty chemicals', grades: 'Detergent grade', pack: 'Drum, ISO tank', use: 'LABSA production, detergents' },
  { name: 'Caustic soda', cat: 'Specialty chemicals', grades: 'Flakes 99%, lye 48–50%', pack: '25 kg bags, ISO tank', use: 'Soap, alumina, water treatment' },
  { name: 'Sulphur', cat: 'Specialty chemicals', grades: 'Granular, lump', pack: 'Jumbo bags, bulk', use: 'Fertilisers, sulphuric acid, rubber' },
];

export const industries = [
  { title: 'Lubricant blending', icon: 'gear', text: 'Base oils and additives in the viscosity grades your blend sheets call for.' },
  { title: 'Paints, coatings and inks', icon: 'roller', text: 'Aromatic and aliphatic solvents with consistent evaporation and purity.' },
  { title: 'Plastics and packaging', icon: 'bottle', text: 'Polyethylene, polypropylene and PVC in film, moulding and extrusion grades.' },
  { title: 'Detergents and cleaning', icon: 'bubbles', text: 'LAB, caustic soda, glycols and alcohols for household and industrial formulas.' },
  { title: 'Roads and construction', icon: 'road', text: 'Penetration and viscosity grade bitumen for paving and waterproofing.' },
  { title: 'Textiles and fibres', icon: 'spool', text: 'Fibre-grade MEG and intermediates for polyester production.' },
];

export const steps = [
  { title: 'Share the requirement', text: 'Product, grade, quantity, packaging, destination and target delivery month.' },
  { title: 'Specification review', text: 'We check the spec against available supply and send the CoA and SDS for your approval.' },
  { title: 'Commercial offer', text: 'A written offer with price basis, Incoterm, payment terms, lead time and validity.' },
  { title: 'Order and inspection', text: 'Purchase order confirmed, with independent pre-shipment inspection available on request.' },
  { title: 'Shipment and documents', text: 'Loading, freight and full shipping documents, with updates until the material arrives.' },
];

export const documents = [
  { code: 'CoA', name: 'Certificate of analysis', text: 'Batch test results against the agreed specification.' },
  { code: 'SDS', name: 'Safety data sheet', text: 'Handling, storage, transport and emergency information.' },
  { code: 'TDS', name: 'Technical data sheet', text: 'Typical properties and application guidance for the grade.' },
  { code: 'CoO', name: 'Certificate of origin', text: 'Issued for customs clearance and preferential duty where eligible.' },
  { code: 'B/L', name: 'Bill of lading and packing list', text: 'Shipment, weights, seal numbers and container details.' },
  { code: 'Insp.', name: 'Inspection report', text: 'Third-party quantity and quality report when requested.' },
];

export const packaging = [
  { name: 'Steel and HDPE drums', icon: 'drum', size: '180 to 210 kg' },
  { name: 'IBC totes', icon: 'ibc', size: '1,000 litres' },
  { name: 'Bags', icon: 'bag', size: '25 kg, palletised' },
  { name: 'Jumbo bags', icon: 'jumbo', size: '500 to 1,250 kg' },
  { name: 'Flexitanks', icon: 'flexitank', size: 'up to 24,000 litres' },
  { name: 'ISO tanks', icon: 'iso', size: 'up to 26,000 litres' },
  { name: 'Bulk vessel', icon: 'vessel', size: 'by parcel' },
];

export const faqs = [
  {
    q: 'What is your minimum order quantity?',
    a: 'It depends on the product and packaging. Most drummed and bagged products start from one full container load. Tell us your volume and we will say what is practical.',
  },
  {
    q: 'Can you supply to my country?',
    a: 'Share your destination port or city in the enquiry. We confirm whether the product can be shipped there and which documents your customs authority needs.',
  },
  {
    q: 'Can I see documents before ordering?',
    a: 'Yes. The certificate of analysis and safety data sheet for the offered material are shared at the offer stage, so your QA team can approve the grade first.',
  },
  {
    q: 'Do you offer samples?',
    a: 'For many products a sample can be arranged before a first order. Mention it in your enquiry along with the delivery address for the sample.',
  },
  {
    q: 'Which Incoterms do you work on?',
    a: 'Offers are usually made on FOB, CFR or CIF terms. Other terms can be discussed depending on the product and route.',
  },
];

// Typical CAS numbers for the single-substance and polymer products above.
// Mixtures and grade-specific products are marked "See CoA". Confirm each one against the CoA for the grade offered.
export const casNumbers = {
  'Group I base oil': 'Mixture, see CoA',
  'Group II base oil': 'Mixture, see CoA',
  'Recycled base oil': 'Mixture, see CoA',
  Toluene: '108-88-3',
  'Xylene (mixed)': '1330-20-7',
  Methanol: '67-56-1',
  'White spirit / mineral turpentine': '8052-41-3',
  HDPE: '9002-88-4',
  'LDPE / LLDPE': '9002-88-4',
  Polypropylene: '9003-07-0',
  'PVC resin': '9002-86-2',
  'Monoethylene glycol (MEG)': '107-21-1',
  'Diethylene glycol (DEG)': '111-46-6',
  'Isopropyl alcohol (IPA)': '67-63-0',
  Bitumen: '8052-42-4',
  'Paraffin wax': '8002-74-2',
  'Petroleum jelly': '8009-03-8',
  'Linear alkyl benzene (LAB)': '123-01-3',
  'Caustic soda': '1310-73-2',
  Sulphur: '7704-34-9',
};

// Safety, handling and compliance commitments. Only add certificates once they are held.
export const compliance = [
  {
    title: 'Safety data sheet with every product',
    text: 'Shared at the offer stage in the standard 16-section format, so your safety team can check handling before the order is confirmed.',
  },
  {
    title: 'Dangerous goods declared correctly',
    text: 'Hazardous cargo is declared, packed and labelled to the IMDG Code for sea freight and ADR for road transport wherever those rules apply.',
  },
  {
    title: 'Traceable batches',
    text: 'Every shipment carries batch and lot numbers that link the CoA, packing list and bill of lading to the material loaded.',
  },
  {
    title: 'Responsible sourcing questions answered',
    text: 'We answer supplier questions on origin, traceability and emissions when your procurement policy asks for them.',
  },
  {
    title: 'Off-spec and claims handling',
    text: 'Quality or damage claims are logged, investigated and answered in writing, with the batch records attached.',
  },
];

export const legalLinks = [
  { href: '/terms/', label: 'Terms of sale' },
  { href: '/privacy/', label: 'Privacy notice' },
];
