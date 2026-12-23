/**
 * Central configuration for Johns Tower website.
 * Update any text, phone numbers, email, clients, or images here,
 * then run `npm run build` to update `dist/`.
 */
export const siteConfig = {
  brand: {
    name: 'Johns Tower',
    shortLocation: 'Pathanapuram, Kollam, Kerala',
    fullAddress: 'Pidavoor P.O., Pathanapuram, Kollam District, Kerala',
    mapsQuery: 'Pidavoor+P.O.,+Pathanapuram,+Kollam,+Kerala',
    email: 'mj.binoy@gmail.com',
    phones: [
      { label: '+91 8086137286', href: 'tel:+918086137286' },
      { label: '+965 66260430', href: 'tel:+96566260430' },
      { label: '+965 94064571', href: 'tel:+96594064571' },
    ],
  },

  owner: {
    eyebrow: 'The Visionary',
    heading: 'A Dream Built in Honor of a Father',
    image: './assets/images/owner/owner.webp',
    quote:
      '“Naming this tower after my father is my way of keeping his values of integrity and service alive. It was always my dream to build something lasting for Pathanapuram—a landmark that brings modern commerce, opportunity, and pride to the very place we call home.”',
    bio: 'Envisioned as more than just a commercial complex, Johns Tower reflects a lifelong commitment to developing Pathanapuram’s local economy—creating a space where businesses thrive and the community grows together.',
    role: 'Founder & Managing Director — Johns Tower',
  },

  floors: [
    {
      level: '03',
      floor: '3rd Floor',
      status: 'Available for Rent',
      name: 'Commercial / Office Space',
      category: '1,500 sq. ft. — Bright, customizable suite with elevator access and full power backup.',
      image: null,
      zoomOut: false,
      url: null,
    },
    {
      level: '02',
      floor: '2nd Floor',
      status: 'Available for Rent',
      name: 'Commercial / Office Space',
      category: '1,500 sq. ft. — Spacious open floor plate ideal for offices, clinics, or showrooms.',
      image: null,
      zoomOut: false,
      url: null,
    },
    {
      level: '01',
      floor: '1st Floor',
      status: 'Occupied',
      name: 'ESAF Co-op',
      category: 'Banking & Financial Services',
      image: './assets/images/clients/esaf-coop-1st-floor.webp',
      zoomOut: false,
      url: 'https://esafcooperative.in',
    },
    {
      level: 'G',
      floor: 'Gnd Floor',
      status: 'Occupied',
      name: 'Vanitham Margin Free Market',
      category: 'Retail & Supermarket',
      image: './assets/images/clients/vanitham-ground-floor.webp',
      zoomOut: true,
      url: 'https://vanitham.com',
    },
  ],

  gallerySections: [
    {
      eyebrow: 'Exterior',
      title: 'ACP Cladding & High-Grade Glass Facade',
      description:
        'Finished with modern ACP tiles and high-grade architectural glass, maintained with periodic cleaning to keep the building looking pristine. Prominently located at Pidavoor Junction, opposite Canara Bank.',
      items: [
        { image: './assets/images/exterior/building-new.webp', alt: 'Johns Tower — Main Elevation' },
        { image: './assets/images/exterior/tower-front-1.webp', alt: 'Front View I' },
        { image: './assets/images/exterior/tower-front-2.webp', alt: 'Front View II' },
        { image: './assets/images/exterior/tower-long-1.webp', alt: 'Long View I' },
        { image: './assets/images/exterior/tower-long-2.webp', alt: 'Long View II' },
        { image: './assets/images/exterior/tower-long-3.webp', alt: 'Long View III' },
        { image: './assets/images/exterior/tower-tilted.webp', alt: 'Architectural Angle' },
      ],
    },
    {
      eyebrow: 'Interior',
      title: '1,500 Sq. Ft. Per Floor',
      description:
        'Each floor spans 1,500 sq. ft. of open, versatile commercial space—featuring clean tiling throughout every floor, bright natural light, and flexible layouts ready for retail or corporate offices.',
      items: [
        { image: './assets/images/interior/interior-1.webp', alt: 'Interior Space I' },
        { image: './assets/images/interior/interior-2.webp', alt: 'Interior Space II' },
        { image: './assets/images/interior/interior-3.webp', alt: 'Interior Space III' },
        { image: './assets/images/interior/interior-4.webp', alt: 'Interior Space IV' },
        { image: './assets/images/interior/interior-5.webp', alt: 'Interior Space V' },
        { image: './assets/images/interior/interior-6.webp', alt: 'Interior Space VI' },
      ],
    },
    {
      eyebrow: 'Inauguration',
      title: 'Inaugurated in August 2016',
      description:
        'Johns Tower was officially inaugurated in August 2016 with a grand ceremony—bringing together community leaders, dignitaries, and well-wishers to celebrate a new commercial landmark in Pathanapuram.',
      items: [
        { image: './assets/images/inauguration/lighting-1.webp', alt: 'Lamp Lighting Ceremony I' },
        { image: './assets/images/inauguration/lighting-2.webp', alt: 'Lamp Lighting Ceremony II' },
        { image: './assets/images/inauguration/lighting-3.webp', alt: 'Lamp Lighting Ceremony III' },
        { image: './assets/images/inauguration/parade.webp', alt: 'Inauguration Parade' },
      ],
    },
  ],
};
