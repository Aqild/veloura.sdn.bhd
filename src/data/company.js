// =====================================================================
//  COMPANY DETAILS - edit everything in this one file.
//  Names, address, phone, jobs, FAQ and partner links on the pages
//  (About, Team, Contact, FAQ, Returns, Partners, Security) come from here.
//  The values below are SAMPLE text: replace them with your real details.
// =====================================================================
export const company = {
  name: 'Veloura',
  legalName: 'Veloura Sdn. Bhd.',          // SAMPLE - use your real registered name
  regNo: '202601000000 (000000-X)',        // SAMPLE - your SSM registration number
  tagline: 'More than a fragrance, a feeling.',
  email: 'hello@veloura.example',          // SAMPLE
  phone: '+60 12-345 6789',                // SAMPLE
  whatsapp: '60123456789',                 // SAMPLE, digits only, used for the WhatsApp button
  address: ['Veloura Sdn. Bhd.', 'No. 1, Jalan Contoh 1/1', 'Taman Contoh, 43300 Seri Kembangan', 'Selangor, Malaysia'], // SAMPLE
  hours: ['Mon - Fri: 9:00 am - 6:00 pm', 'Sat: 10:00 am - 2:00 pm', 'Sun & public holidays: closed'],
  mapQuery: 'Seri Kembangan, Selangor, Malaysia', // used for the "Open in Google Maps" link
  founded: 2026,
}

// Management team (SAMPLE names - replace)
export const management = [
  { name: 'Aisyah Rahman', role: 'Founder & Chief Executive Officer', bio: 'Leads the brand vision and product design. Keeps every Veloura product simple, clean and made to last.' },
  { name: 'Daniel Tan', role: 'Operations & Logistics Manager', bio: 'Looks after stock, packing and courier partners so every order leaves on time.' },
  { name: 'Priya Nair', role: 'Head of Customer Care', bio: 'Leads the team that answers your messages, handles returns and makes sure you are happy.' },
  { name: 'Hafiz Ismail', role: 'Digital & Marketing Manager', bio: 'Runs the website, social media and online payments.' },
  { name: 'Hafiz Ismail', role: 'Digital & Marketing Manager', bio: 'Runs the website, social media and online payments.' },
  { name: 'Hafiz Ismail', role: 'Digital & Marketing Manager', bio: 'Runs the website, social media and online payments.' },
]

// Employment: why work here + open positions (SAMPLE)
export const employment = {
  intro: 'We are a small team that cares about good design and good service. We hire people who are curious, honest and friendly. Every team member gets training in the first month, a staff discount, and a fair, on-time salary with EPF and SOCSO as required by Malaysian law.',
  benefits: ['Staff discount on all Veloura products', 'Paid training in your first month', 'EPF, SOCSO and EIS as required by law', 'Flexible hours during busy seasons'],
  jobs: [
    { title: 'Customer Care Executive', type: 'Full time', place: 'Selangor', text: 'Reply to customer messages, track orders with couriers and handle returns. Good English and Bahasa Malaysia.' },
    { title: 'Packing & Warehouse Assistant', type: 'Full time', place: 'Selangor', text: 'Pick, pack and label orders. Keep stock counts correct. Careful and neat work.' },
    { title: 'Social Media Content Creator', type: 'Part time', place: 'Remote / Selangor', text: 'Take product photos and short videos and plan weekly posts.' },
  ],
}

// FAQ (uses the accordion "question / answer" template in pages/Faq.jsx)
export const faqs = [
  { group: 'Ordering', items: [
    { q: 'Do I need an account to order?', a: 'Yes. Create a free account (name, phone, email, address and password) so we can deliver your order and you can see your order history in My account.' },
    { q: 'How do I place an order?', a: 'Open a product, choose the volume or size if needed, press Add to Cart, then go to your bag and Checkout. You will see an order number (like VL-00012) when it is done.' },
    { q: 'Can I change or cancel my order?', a: 'Contact us as soon as possible. If the order has not been shipped yet we can change or cancel it, and cancelled items go back into stock.' },
    { q: 'How do I pay?', a: 'You can place the order and pay by card (secure Stripe checkout). Card details are handled by Stripe, never stored on our website.' },
  ] },
  { group: 'Delivery', items: [
    { q: 'How much is shipping?', a: 'A flat rate of RM 8.00 for any order across Malaysia.' },
    { q: 'How long does delivery take?', a: 'Usually 2 - 4 working days after we ship. You will get a courier tracking number on your order.' },
    { q: 'Which couriers do you use?', a: 'Pos Laju, J&T Express, DHL eCommerce and Ninja Van. See the Track order page to check your parcel.' },
  ] },
  { group: 'Products', items: [
    { q: 'Are the perfumes original?', a: 'Yes. Every Veloura perfume is our own Eau de Parfum, made for the Veloura fragrance collection.' },
    { q: 'How do I choose my t-shirt size?', a: 'Pick S, M, L or XL on the product page. Boxy tees fit loose, crop tees fit close. If you are between sizes, we suggest the bigger one.' },
    { q: 'Why is a product sold out?', a: 'Stock is limited. Subscribe with your email at the bottom of any page to hear first about restocks.' },
  ] },
  { group: 'Returns & support', items: [
    { q: 'Can I return an item?', a: 'Yes, unopened items can be returned within 7 days of delivery. Read the full Returns & quality guarantee page.' },
    { q: 'My item arrived damaged. What now?', a: 'Please contact us within 48 hours with your order number and a photo. We will send a replacement or refund you.' },
    { q: 'How can I contact you?', a: 'Use the Contact page, email us or send a WhatsApp message. We reply within 1 working day.' },
  ] },
]

// Links to other companies' websites (extra service for customers)
export const couriers = [
  { name: 'Pos Laju', url: 'https://www.pos.com.my', track: null, text: 'Malaysia national courier.' },
  { name: 'J&T Express', url: 'https://www.jtexpress.my', track: null, text: 'Fast parcel delivery across Malaysia.' },
  { name: 'DHL eCommerce', url: 'https://www.dhl.com/my-en/home/tracking.html', track: (n) => `https://www.dhl.com/my-en/home/tracking.html?tracking-id=${encodeURIComponent(n)}`, text: 'Delivery and tracking.' },
  { name: 'Ninja Van', url: 'https://www.ninjavan.co/en-my/tracking', track: (n) => `https://www.ninjavan.co/en-my/tracking?id=${encodeURIComponent(n)}`, text: 'Last-mile delivery in Malaysia.' },
]
export const partners = [
  { group: 'Our delivery partners', items: couriers.map(({ name, url, text }) => ({ name, url, text })) },
  { group: 'Payments & safety', items: [
    { name: 'Stripe', url: 'https://stripe.com', text: 'Our secure card payment provider.' },
    { name: 'National Consumer Complaints Centre (NCCC)', url: 'https://www.nccc.org.my', text: 'Free help and advice for Malaysian consumers.' },
    { name: 'Ministry of Domestic Trade and Costs of Living (KPDN)', url: 'https://www.kpdn.gov.my', text: 'Consumer rights and e-commerce rules in Malaysia.' },
    { name: 'Personal Data Protection Department (JPDP)', url: 'https://www.pdp.gov.my', text: 'Information about how your personal data must be protected.' },
  ] },
  { group: 'Useful tools', items: [
    { name: 'Squoosh', url: 'https://squoosh.app', text: 'Free tool to shrink product photos.' },
    { name: 'Google Maps', url: 'https://www.google.com/maps', text: 'Find our address and get directions.' },
  ] },
]
