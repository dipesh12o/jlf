export interface MemberPhone {
  label?: string;
  number: string;
  whatsapp?: boolean;
}

export interface MemberBusiness {
  id: string;
  slug: string;
  businessName: string;
  brandName?: string;
  memberName?: string;
  additionalMembers?: string[];
  associatedLeadershipRole?: 'Founder — JLF' | 'Co-Founder — JLF';
  category: string;
  description: string;
  services: string[];
  brandsCarried?: string;
  address?: string;
  branches?: string[];
  location?: string;
  phoneNumbers: MemberPhone[];
  instagramHandle?: string;
  instagramUrl?: string;
  website?: string;
  logo?: string;
  image?: string;
  featured?: boolean;
}

/**
 * Shared single source of truth for all JLF Member Businesses,
 * including Founder and Co-Founder enterprises.
 */
export const membersData: MemberBusiness[] = [
  {
    id: 'member-dhobilite',
    slug: 'dhobilite-laundry-and-dry-cleaning',
    businessName: 'Dhobilite — Laundry & Dry Cleaning',
    memberName: 'Mr. Praveen Janu',
    associatedLeadershipRole: 'Founder — JLF',
    category: 'Laundry, Dry Cleaning & Cleaning Services',
    description:
      'Dhobilite provides professional laundry and dry cleaning services in Jhunjhunu, including garment care, steam ironing, sofa, curtain, carpet, and shoe cleaning, with free pickup and delivery.',
    services: [
      'Laundry Service',
      'Dry Cleaning',
      'Steam Ironing',
      'Sofa Cleaning',
      'Curtain Cleaning',
      'Carpet Cleaning',
      'Shoe Cleaning',
      'Wash & Fold',
      'Stain Removal',
      'Free Pickup & Delivery',
    ],
    address: 'Near Agarsen Circle, Bagar Road, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '7891297173', whatsapp: true }],
    image: '/images/member-garment-care.jpg',
    featured: true,
  },
  {
    id: 'member-shri-navrang-jewellers',
    slug: 'shri-navrang-jewellers',
    businessName: 'Shri Navrang Jewellers',
    memberName: 'Mr. Ajay Jangir',
    associatedLeadershipRole: 'Co-Founder — JLF',
    category: 'Jewellery & Financial Advisory',
    description:
      'Shri Navrang Jewellers offers gold and silver jewellery, custom jewellery designs, and financial advisory services in Jhunjhunu.',
    services: [
      'Gold & Silver Jewellery',
      'Custom Jewellery Design',
      'Income Tax Consultation',
      'Financial Advisory',
    ],
    address: 'Behind Sonu Monu Complex, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '8094150075', whatsapp: true }],
    image: '/images/member-jewellery.jpg',
    featured: true,
  },
  {
    id: 'member-the-car-bath',
    slug: 'the-car-bath',
    businessName: 'THE CAR BATH',
    memberName: 'Mr. Hemant Jangir',
    associatedLeadershipRole: 'Co-Founder — JLF',
    category: 'Car Detailing & Modifications',
    description:
      'THE CAR BATH provides premium car detailing, paint protection, ceramic coating, polishing, interior cleaning, and vehicle modification services in Jhunjhunu.',
    services: [
      'Paint Protection Film (PPF)',
      'Ceramic Coating',
      'Paint Correction',
      'Scratch Removal',
      'Interior Deep Cleaning',
      'Exterior Detailing',
      'Polishing',
      'Chrome Delete',
      'Custom Modifications',
      'Headlight Restoration',
      'Alloy Wheel Care',
      'Complete Car Makeover',
    ],
    address: 'Near Manglam Residency, Bagar Road, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '8094521777', whatsapp: true }],
    instagramHandle: '@the_car_bath_jhunjhunu',
    instagramUrl: 'https://www.instagram.com/the_car_bath_jhunjhunu/',
    image: '/images/member-car-detailing.jpg',
    featured: true,
  },
  {
    id: 'member-sr-salon',
    slug: 'sr-salon',
    businessName: 'S R Salon',
    memberName: 'Rakhi Jakhar',
    category: 'Women Salon & Beauty Academy',
    description:
      'S R Salon is a beauty salon and academy in Jhunjhunu offering bridal makeup, beauty treatments, hair styling, nail extensions, and professional beauty training.',
    services: [
      'Airbrush Bridal Makeup',
      'Bridal Makeup',
      'Skin Treatments',
      'Hair Treatments',
      'Hair Styling',
      'Nail Extensions',
      'Hair Extensions',
      'Beauty Academy',
    ],
    branches: [
      '1st Floor, B L Tower, Near Sunil Book Depot, Mandawa Modh, Jhunjhunu',
      '2nd Floor, ICICI Bank, Mahadev Tower, Road No. 2, Jhunjhunu',
    ],
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '7976506553', whatsapp: true }],
  },
  {
    id: 'member-shree-solar-innovation',
    slug: 'shree-solar-innovation',
    businessName: 'Shree Solar Innovation',
    memberName: 'Amit Godara',
    category: 'Solar Energy Solutions',
    description:
      'Shree Solar Innovation provides solar energy solutions for homes and businesses in Jhunjhunu, including installation, energy consultation, and maintenance.',
    services: ['Solar Panel Installation', 'Energy Consultation', 'Solar Maintenance'],
    address: 'Near Police Line, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '9166029222', whatsapp: true }],
  },
  {
    id: 'member-rv-enterprise',
    slug: 'rv-enterprise',
    businessName: 'RV Enterprise',
    memberName: 'Vipin Pareek',
    category: 'Timber, Plywood & Hardware',
    description:
      'RV Enterprise supplies timber, plywood, laminates, doors, MDF, and interior materials for construction, furniture, and interior projects.',
    services: ['Timber', 'Plywood', 'Laminates', 'Flush Doors', 'MDF', 'Interior Materials'],
    address: 'Ward No. 24, Near Nobel Ayurvedic Hospital, Golai Mod, Road No. 03, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '8233922017', whatsapp: true }],
  },
  {
    id: 'member-virasat-interior',
    slug: 'virasat-interior',
    businessName: 'Virasat Interior',
    memberName: 'Ashish Jangid',
    category: 'Interior Design & Furniture',
    description:
      'Virasat Interior provides residential and commercial interior design, furniture solutions, space planning, renovation, and turnkey interior projects.',
    services: [
      'Residential Interior Design',
      'Commercial Interior Design',
      'Modular Furniture',
      'Custom Furniture',
      'Space Planning',
      '3D Concepts',
      'Renovation',
      'Turnkey Solutions',
      'Interior Decor',
    ],
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '9950508356', whatsapp: true }],
  },
  {
    id: 'member-shree-the-interior-fantasy',
    slug: 'shree-the-interior-fantasy',
    businessName: 'Shree The Interior Fantasy',
    memberName: 'Sumit Pareek',
    category: 'Interior Products & Furnishing',
    description:
      'Shree The Interior Fantasy offers interior products and furnishing solutions for homes and offices.',
    services: ['Wallpapers', 'Curtains', 'Blinds', 'Sofa Fabrics', 'Flooring'],
    address: 'Near Panchdev Mandir, Bagad Road, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '8058350008', whatsapp: true }],
  },
  {
    id: 'member-vishal-enterprises',
    slug: 'vishal-enterprises',
    businessName: 'Vishal Enterprises',
    memberName: 'Vishal Singh',
    category: 'Stationery & E-Mitra Services',
    description:
      'Vishal Enterprises offers stationery products and digital services, including PAN card applications, passport services, exam forms, and other E-Mitra-related services.',
    services: [
      'Stationery',
      'PAN Card Services',
      'Passport Applications',
      'Exam Forms',
      'Digital Services',
      'E-Mitra Services',
    ],
    address: '1 CH 1, BL Tower, Mandawa Mod, Housing Board, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '9694741096', whatsapp: true }],
  },
  {
    id: 'member-bachpan-hospital',
    slug: 'bachpan-hospital',
    businessName: 'Bachpan Hospital',
    memberName: 'Dr. Narendra Jangir',
    category: 'Pediatric & Healthcare Services',
    description:
      'Bachpan Hospital provides pediatric and newborn healthcare services, along with physiotherapy and rehabilitation.',
    services: ['Pediatric Care', 'Newborn Care', 'Physiotherapy', 'Rehabilitation'],
    address: 'Indraj Heights, Gudha Mode, Road No. 3, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '8385085655', whatsapp: true }],
  },
  {
    id: 'member-shri-shyam-enterprises',
    slug: 'shri-shyam-enterprises',
    businessName: 'Shri Shyam Enterprises',
    memberName: 'Naveen Saini',
    category: "Men's Fashion & Clothing",
    description:
      "Shri Shyam Enterprises is a men's fashion store offering clothing for everyday wear, formal occasions, and weddings, with retail and wholesale availability.",
    services: [
      'Suits',
      'Blazers',
      'Sherwani',
      'Shirts',
      'Jeans',
      'Trousers',
      "Men's Fashion",
      'Wholesale & Retail',
    ],
    address: 'Opposite Jamuna Resort, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '9352224010', whatsapp: true }],
  },
  {
    id: 'member-bharat-light-house',
    slug: 'bharat-light-house',
    businessName: 'Bharat Light House',
    memberName: 'Lokesh Meel',
    category: 'Electrical Products & Power Solutions',
    description:
      'Bharat Light House provides electrical products and power solutions for homes and businesses, including inverters, batteries, wiring, and electrical accessories.',
    services: [
      'Inverters',
      'Batteries',
      'Electrical Products',
      'Home Electrical Items',
      'Shop Electrical Items',
      'Wiring',
      'Electrical Accessories',
    ],
    address: 'Road No. 1, Kalu Market, Station Road, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '9928200225', whatsapp: true }],
    instagramHandle: '@bharat_lighthouse_',
    instagramUrl: 'https://www.instagram.com/bharat_lighthouse_/',
  },
  {
    id: 'member-jamway-fincorp',
    slug: 'jamway-fincorp',
    businessName: 'Jamway Fincorp',
    category: 'Financial Services & Advisory',
    description:
      'Jamway Fincorp provides financial planning, advisory, and compliance services for individuals and businesses.',
    services: [
      'Financial Planning',
      'Financial Advisory',
      'Compliance Services',
      'Financial Solutions',
    ],
    address: 'Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '9782720180', whatsapp: true }],
  },
  {
    id: 'member-vinayak-prints',
    slug: 'vinayak-prints',
    businessName: 'Vinayak Prints',
    memberName: 'Sandeep Kumar',
    category: 'Advertising & Printing',
    description:
      'Vinayak Prints provides advertising, printing, and design solutions, including hoardings, wedding cards, and other promotional materials.',
    services: [
      'Advertising',
      'Printing',
      'Hoardings',
      'Wedding Cards',
      'Creative Designs',
      'Promotional Materials',
    ],
    address: 'Sharda Complex, Mandawa Mod, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '7597754985', whatsapp: true }],
  },
  {
    id: 'member-surya-trading-company',
    slug: 'surya-trading-company',
    businessName: 'Surya Trading Company',
    memberName: 'Vinay Shekhawat',
    category: 'Construction & Building Materials',
    description:
      'Surya Trading Company supplies construction and building materials for residential and commercial projects.',
    services: [
      'Cement',
      'Steel',
      'Paints',
      'Modular Kitchens',
      'UPVC Windows',
      'Construction Materials',
    ],
    address: 'Road No. 3, Near Skyline Hospital, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '7742379700', whatsapp: true }],
  },
  {
    id: 'member-hanu-insurance-broking',
    slug: 'hanu-insurance-broking-and-financial-advisors',
    businessName: 'Hanu Insurance Broking & Financial Advisors',
    memberName: 'Sachin Khedar',
    category: 'Insurance & Real Estate',
    description:
      'Hanu Insurance Broking & Financial Advisors provides insurance and real estate brokerage services in Jhunjhunu.',
    services: [
      'Motor Insurance',
      'Health Insurance',
      'Insurance Advisory',
      'Real Estate Brokerage',
    ],
    address: 'Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '6399935393', whatsapp: true }],
  },
  {
    id: 'member-shri-govindam',
    slug: 'shri-govindam-rungta',
    businessName: 'Shri Govindam (Rungta)',
    memberName: 'Aman Rungta',
    additionalMembers: ['Rajat Rungta'],
    category: 'Fashion & Ethnic Wear',
    description:
      'Shri Govindam offers fashion and ethnic clothing for men, women, and children, including occasion wear and family collections.',
    services: [
      'Party Wear',
      'Western Wear',
      'Designer Kurtis',
      'Kids Wear',
      'Night Wear',
      'Family Clothing Collections',
      'Ethnic Wear',
    ],
    address: 'Sabzi Mandi, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [
      { label: 'Aman Rungta', number: '9509801657', whatsapp: true },
      { label: 'Rajat Rungta', number: '8824353036', whatsapp: true },
    ],
  },
  {
    id: 'member-smb-and-sons',
    slug: 'smb-and-sons-manglam-food-products',
    businessName: 'SMB & Sons (Manglam Food Products)',
    brandName: 'Kaalu G',
    memberName: 'Manish Saini',
    category: 'Food Products, Spices & Pickles',
    description:
      'SMB & Sons, operating under Manglam Food Products and its Kaalu G brand, produces traditional spices and pickles, offering retail products and bulk supply.',
    services: [
      'Spice Blends',
      'Traditional Pickles',
      'Food Products',
      'Bulk Supply',
      'Distribution',
      'Doorstep Delivery',
    ],
    address: 'Jhunjhunu, Rajasthan',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '8107251503', whatsapp: true }],
  },
  {
    id: 'member-tylofast',
    slug: 'tylofast',
    businessName: 'Tylofast',
    memberName: 'Mr. Ravindra Singh',
    category: 'Tile Adhesive Manufacturing',
    description:
      'Tylofast manufactures tile adhesive and bonding solutions for tiles, marble, and stone installations.',
    services: [
      'Tile Adhesive',
      'Tile Bonding Solutions',
      'Marble Bonding Solutions',
      'Stone Installation Solutions',
    ],
    phoneNumbers: [],
  },
  {
    id: 'member-saran-dental-hospital',
    slug: 'saran-dental-hospital',
    businessName: 'Saran Dental Hospital',
    memberName: 'Dr. Toni Saran',
    category: 'Dental Healthcare',
    description:
      'Saran Dental Hospital provides comprehensive dental care, including implants, orthodontic braces, aligners, veneers, and dental extractions.',
    services: [
      'Dental Implants',
      'Orthodontic Braces',
      'Aligners',
      'Veneers',
      'Third Molar Extraction',
      'General Dental Care',
    ],
    address: 'Bachpan Hospital Ke Niche, Gudha Mod, Road No. 3, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '9784711722', whatsapp: true }],
  },
  {
    id: 'member-antriksh-photography',
    slug: 'antriksh-photography-and-video-vision-jjn',
    businessName: 'Antriksh Photography & Video-Vision JJN',
    memberName: 'Ankit Kumar',
    category: 'Photography, Videography & Event Production',
    description:
      'Antriksh Photography & Video-Vision JJN provides wedding photography, destination shoots, corporate branding, drone videography, LED walls, albums, and creative content production.',
    services: [
      'Wedding Photography',
      'Destination Shoots',
      'Corporate Branding',
      'Drone Videography',
      'LED Walls',
      'Premium Albums',
      'Creative Content Production',
      'Videography',
    ],
    address: 'Bakra Mod, Jhunjhunu, Rajasthan',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [
      { number: '9468746811', whatsapp: true },
      { number: '9828606811', whatsapp: true },
    ],
  },
  {
    id: 'member-bhavya-enterprises',
    slug: 'bhavya-enterprises',
    businessName: 'Bhavya Enterprises',
    memberName: 'Dinesh Kumar Saini',
    category: 'Accounting & Inventory Software',
    description:
      'Bhavya Enterprises provides accounting and inventory software solutions, including Marg ERP and Busy Accounting Software, with specialization in Pharma, FMCG, and Automobile businesses.',
    services: [
      'Marg ERP Software',
      'Busy Accounting Software',
      'Accounting Solutions',
      'Inventory Management',
      'Software Implementation',
      'Pharma Business Solutions',
      'FMCG Business Solutions',
      'Automobile Business Solutions',
    ],
    address: 'Opposite Jamuna Resort, Bagar Road, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '8005652755', whatsapp: true }],
  },
  {
    id: 'member-dr-pachar-skin-clinic',
    slug: 'dr-pachar-skin-clinic',
    businessName: 'Dr. Pachar Skin Clinic',
    memberName: 'Dr. Sandeep Pachar',
    category: 'Dermatology, Skin & Hair Care',
    description:
      'Dr. Pachar Skin Clinic provides dermatology, skin, hair, and cosmetology services, including acne treatment, pigmentation care, laser procedures, and hair restoration.',
    services: [
      'Dermatology',
      'Skin Treatments',
      'Hair Care',
      'Cosmetology',
      'Acne Treatment',
      'Pigmentation Treatment',
      'Laser Treatments',
      'PRP',
      'Hydrafacial',
      'Hair Restoration',
    ],
    address: 'B-159, Indira Nagar, Mandawa Mode, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '7627058990', whatsapp: true }],
  },
  {
    id: 'member-keshav-eye-hospital',
    slug: 'keshav-eye-hospital-and-retina-care',
    businessName: 'Keshav Eye Hospital & Retina Care',
    memberName: 'Dr. Kalpit Jangid',
    category: 'Eye Healthcare',
    description:
      'Keshav Eye Hospital & Retina Care provides comprehensive eye care services, including cataract treatment, retina care, squint treatment, pediatric eye care, and laser procedures.',
    services: [
      'Cataract Treatment',
      'Retina Care',
      'Squint Treatment',
      'Pediatric Eye Care',
      'Laser Procedures',
      'Comprehensive Eye Care',
    ],
    address: 'Dudi Tower, Near Mandawa Mod, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '9509314311', whatsapp: true }],
  },
  {
    id: 'member-parul-computers',
    slug: 'parul-computers',
    businessName: 'PARUL COMPUTERS',
    memberName: 'Mayank Jangid',
    category: 'Computers, IT & Technology Solutions',
    description:
      'PARUL COMPUTERS provides computer and IT solutions, including laptops, custom PCs, IT infrastructure, surveillance systems, hardware support, and after-sales services.',
    services: [
      'Laptops',
      'Custom-Built PCs',
      'IT Infrastructure',
      'Surveillance Solutions',
      'Hardware Support',
      'Computer Accessories',
      'After-Sales Service',
    ],
    address: 'Shop No. 19 & 22, Bombay Complex, Station Road, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [{ number: '9782454763', whatsapp: true }],
  },
  {
    id: 'member-rakinfohub',
    slug: 'rakinfohub',
    businessName: 'Rakinfohub',
    memberName: 'Kapil Jhajharia',
    category: 'IT Infrastructure & Networking Solutions',
    description:
      'Rakinfohub provides IT infrastructure, enterprise networking, cybersecurity, server solutions, and Apple product sales and services.',
    services: [
      'Authorized Netgear Distribution',
      'Enterprise Networking',
      'Server Supply',
      'Server Setup',
      'Server Maintenance',
      'Cybersecurity',
      'Data Protection',
      'Apple Laptop Sales',
      'Apple Laptop Repair',
      'Apple Service',
    ],
    address: 'Jaipur, Rajasthan',
    location: 'Jaipur, Rajasthan',
    phoneNumbers: [{ number: '9610221313', whatsapp: true }],
  },
  {
    id: 'member-saurabh-agencies',
    slug: 'saurabh-agencies',
    businessName: 'Saurabh Agencies',
    memberName: 'Saurabh Tulsyan',
    category: 'Kitchenware, Hotelware & Corporate Gifting',
    description:
      'Saurabh Agencies supplies kitchenware, hotelware, corporate gifting products, and household items in Jhunjhunu.',
    services: [
      'Steel Products',
      'Brass Products',
      'Copper Products',
      'Crockery',
      'Glassware',
      'Plastic Products',
      'Kitchenware',
      'Hotelware',
      'Corporate Gifts',
    ],
    brandsCarried: 'Milton, Hawkins, Futura, Vinod, Treo, Prestige, and others',
    address: 'Ground Floor, Rajkamal Enclave, Modi Road, Near Jaat Boarding, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [
      { number: '9636930065', whatsapp: true },
      { number: '8879872487', whatsapp: true },
    ],
  },
  {
    id: 'member-dinesh-bakery',
    slug: 'dinesh-bakery-and-the-cake-tower',
    businessName: 'Dinesh Bakery & The Cake Tower',
    memberName: 'Vijay Saini',
    category: 'Bakery, Cakes & Confectionery',
    description:
      'Dinesh Bakery & The Cake Tower offers vegetarian bakery products, customized cakes, confectionery, wholesale supplies, and gifting hampers.',
    services: [
      '100% Vegetarian Bakery Products',
      'Customized Cakes',
      'Designer Cakes',
      'Fresh Bakery Products',
      'Wholesale Supply',
      'Retail Supply',
      'Customized Gift Hampers',
    ],
    address: 'Jhunjhunu & Nawalgarh',
    location: 'Jhunjhunu & Nawalgarh',
    phoneNumbers: [{ number: '8302229996', whatsapp: true }],
  },
  {
    id: 'member-rk-store',
    slug: 'rk-store',
    businessName: 'RK Store',
    memberName: 'Ravikant Verma',
    category: 'Nutrition, Fitness, Cycles & Lifestyle Products',
    description:
      "RK Store is a retail store offering sports nutrition, bicycles, electric ride-on vehicles, helmets, sportswear, and cycling accessories.",
    services: [
      'Sports Nutrition',
      'Protein Supplements',
      'Bicycles',
      'E-Cycles',
      "Kids' Electric Vehicles",
      'Ride-On Vehicles',
      'Helmets',
      'Cycling Accessories',
      'Sportswear',
      'Activewear',
      'Product Guidance',
    ],
    address: 'A-34, Maan Nagar, Near Bajiya Hospital, Road No. 2, Jhunjhunu – 333001',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [
      { number: '6376386050', whatsapp: true },
      { number: '7821023510', whatsapp: true },
    ],
  },
  {
    id: 'member-jiya-creations',
    slug: 'jiya-creations',
    businessName: 'Jiya Creations',
    memberName: 'Ravindra Singh',
    additionalMembers: ['Mrs. Sangita'],
    category: 'Toys, Home Decor, Gifts & Lifestyle',
    description:
      'Jiya Creations offers toys, home decor, gifting products, stationery, home furnishings, bed sheets, and clothing.',
    services: [
      'Toys',
      'Home Decor',
      'Gifting Items',
      'Novelty & Fancy Stationery',
      'Home Furnishings',
      'Bed Sheets',
      'Jockey Clothing',
    ],
    address: '1K7, Housing Board, Mandawa Mod, Jhunjhunu',
    location: 'Jhunjhunu, Rajasthan',
    phoneNumbers: [
      { label: 'Ravindra Singh', number: '8769225300', whatsapp: true },
      { label: 'Mrs. Sangita', number: '9116906935', whatsapp: true },
    ],
  },
];

export function getMemberCategories(): string[] {
  return Array.from(new Set(membersData.map((m) => m.category))).sort((a, b) =>
    a.localeCompare(b)
  );
}

export function getMemberById(id: string): MemberBusiness | undefined {
  return membersData.find((m) => m.id === id);
}
