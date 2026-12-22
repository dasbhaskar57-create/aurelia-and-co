/**
 * Aurelia & Co. — Product Catalog
 * 3 Timepieces (Watches) & 3 Ready-to-Wear / Leather Goods (Apparel)
 */
window.AURELIA_PRODUCTS = [
  {
    id: 1,
    name: 'Lumière 38mm Champagne',
    category: 'watches',
    categoryLabel: 'Watches',
    featured: true,
    price: 48500,
    subtitle: 'Brushed 18k champagne gold PVD case, ivory sunray dial',
    description:
      'Designed in Geneva and assembled with a Swiss quartz movement, the Lumière 38mm balances architectural restraint with warm metallic tones. Paired with a hand-stitched espresso alligator-embossed calfskin strap.',
    image: 'images/watch-lumiere.jpg',
    optionLabel: 'Select Strap',
    options: ['Espresso Alligator Strap', 'Champagne Milanese Mesh', 'Noir Calfskin Strap'],
    specs: [
      'Case Diameter: 38mm · Thickness: 6.8mm',
      'Crystal: Anti-reflective sapphire glass',
      'Water Resistance: 5 ATM (50 meters)',
      'Warranty: 3-Year International Atelier Warranty'
    ]
  },
  {
    id: 2,
    name: 'Chronos Noir Automatic',
    category: 'watches',
    categoryLabel: 'Watches',
    featured: true,
    price: 64000,
    subtitle: '316L brushed steel case, matte charcoal dial with gold indices',
    description:
      'Powered by a 24-jewel Japanese automatic caliber with a 42-hour power reserve, the Chronos Noir pairs a brushed stainless-steel bezel with a deep charcoal dial and warm gold-toned baton hands.',
    image: 'images/watch-chronos.jpg',
    optionLabel: 'Select Strap',
    options: ['Noir Calfskin Strap', 'Brushed Steel Bracelet', 'Slate Suede Strap'],
    specs: [
      'Case Diameter: 40mm · Exhibition caseback',
      'Movement: 24-Jewel Automatic Mechanical',
      'Crystal: Domed sapphire with AR coating',
      'Water Resistance: 10 ATM (100 meters)'
    ]
  },
  {
    id: 3,
    name: 'Atelier Lambskin Jacket',
    category: 'apparel',
    categoryLabel: 'Apparel',
    featured: true,
    price: 52000,
    subtitle: 'Supple Italian lambskin in dark espresso, tailored lapel',
    description:
      'Cut from vegetable-tanned Tuscan lambskin with a softly structured shoulder and concealed horn-button closure. Lined in breathable cupro silk for effortless layering across seasons.',
    image: 'images/apparel-jacket.jpg',
    optionLabel: 'Select Size',
    options: ['Size XS', 'Size S', 'Size M', 'Size L'],
    specs: [
      'Material: 100% Full-Grain Italian Lambskin',
      'Lining: 100% Bemberg Cupro Silk',
      'Fit: Tailored minimalist silhouette',
      'Care: Specialist leather dry clean only'
    ]
  },
  {
    id: 4,
    name: 'Solstice Rose 36mm',
    category: 'watches',
    categoryLabel: 'Watches',
    featured: false,
    price: 44500,
    subtitle: 'Rose gold slim case, mother-of-pearl dial, taupe suede',
    description:
      'An understated dress timepiece featuring an iridescent natural mother-of-pearl dial framed by a warm rose-gold case. Finished with an ultra-soft Italian taupe suede strap.',
    image: 'images/watch-solstice.jpg',
    optionLabel: 'Select Strap',
    options: ['Taupe Suede Strap', 'Ivory Satin Leather', 'Rose Gold Mesh'],
    specs: [
      'Case Diameter: 36mm · Thickness: 6.2mm',
      'Dial: Natural white mother-of-pearl',
      'Crystal: Scratch-resistant sapphire',
      'Water Resistance: 3 ATM (30 meters)'
    ]
  },
  {
    id: 5,
    name: 'Palazzo Structured Tote',
    category: 'apparel',
    categoryLabel: 'Apparel',
    featured: false,
    price: 36000,
    subtitle: 'Architectural cognac calfskin leather with brushed gold clasp',
    description:
      'Handcrafted by Florentine artisans from smooth box calfskin, the Palazzo Tote features a signature brushed-gold architectural clasp, suede-lined interior compartments, and protective metal feet.',
    image: 'images/apparel-tote.jpg',
    optionLabel: 'Select Finish',
    options: ['Cognac Calfskin', 'Espresso Calfskin', 'Noir Calfskin'],
    specs: [
      'Dimensions: 32cm W × 24cm H × 13cm D',
      'Material: Smooth Italian Box Calfskin',
      'Hardware: Custom brushed-gold brass clasp',
      'Includes: Removable crossbody strap & dust bag'
    ]
  },
  {
    id: 6,
    name: 'Sienna Cashmere Overcoat',
    category: 'apparel',
    categoryLabel: 'Apparel',
    featured: false,
    price: 72000,
    subtitle: 'Double-breasted Mongolian cashmere in warm camel',
    description:
      'Woven from 100% Grade-A Inner Mongolian double-faced cashmere, the Sienna Overcoat drapes with fluid precision. Detailed with hand-finished peak lapels and natural horn buttons.',
    image: 'images/apparel-coat.jpg',
    optionLabel: 'Select Size',
    options: ['Size XS', 'Size S', 'Size M', 'Size L'],
    specs: [
      'Material: 100% Grade-A Double-Faced Cashmere',
      'Weight: 620gsm luxurious winter drape',
      'Buttons: Genuine dark horn',
      'Origin: Tailored in Milan, Italy'
    ]
  }
];

window.formatINR = function (amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
};
