// Configuration file for Ambiance Makers website
// Update values here to customize the entire website

export const siteConfig = {
  // Company Info
  company: {
    name: 'Ambiance Makers',
    tagline: 'Transform Your Space Into Magic',
    description: 'Premium interior design services for homes and businesses',
    foundedYear: 2013,
    email: 'hello@ambiancemaker.com',
    phone: '+91 XXXXX XXXXX',
    whatsapp: 'https://wa.me/1234567890',
    locations: ['Delhi', 'Gurgaon', 'Noida'],
  },

  // Hero Section
  hero: {
    heading: 'Transform Your Space Into Magic',
    subheading: 'Ambiance Makers creates bespoke interior designs that reflect your personality and enhance your lifestyle. From modern kitchens to serene bedrooms, we craft spaces that inspire.',
    ctaText: 'Explore Our Work',
    ctaSubText: 'Schedule Free Consultation',
    stats: [
      { number: '500+', label: 'Projects' },
      { number: '1000+', label: 'Happy Clients' },
      { number: '10+', label: 'Years Experience' },
    ],
  },

  // About Section
  about: {
    heading: 'Creating Dreams Into Beautiful Interiors',
    description1: 'At Ambiance Makers, we believe that every space tells a story. Our team of experienced designers combines creativity, functionality, and luxury to create interiors that exceed expectations.',
    description2: 'From concept to completion, we handle every detail with precision and care. Our portfolio spans residential projects, commercial spaces, and luxury installations across the region.',
    features: [
      'Award-winning design team with 10+ years of experience',
      '500+ successfully completed projects',
      'Customized solutions for every budget',
      'Premium materials and sustainable practices',
      'On-time delivery with 100% client satisfaction',
    ],
    values: [
      {
        icon: '🎨',
        title: 'Creative Excellence',
        desc: 'Innovative designs that push boundaries and create lasting impressions',
      },
      {
        icon: '💎',
        title: 'Premium Quality',
        desc: 'Only the finest materials and craftsmanship in every project',
      },
      {
        icon: '🤝',
        title: 'Client First',
        desc: 'Your vision, your comfort, your satisfaction is our priority',
      },
    ],
  },

  // Services
  services: [
    {
      title: 'Space Planning & Design',
      description: 'Strategic layouts that maximize functionality and aesthetics for your space.',
    },
    {
      title: 'Furniture Selection',
      description: 'Curated furniture pieces that align with your style and budget.',
    },
    {
      title: 'Installation & Execution',
      description: 'Seamless implementation with attention to every detail.',
    },
    {
      title: 'Renovation Services',
      description: 'Complete home renovations with modern design principles.',
    },
    {
      title: '3D Visualization',
      description: 'See your space before any work begins with advanced 3D rendering.',
    },
    {
      title: 'Project Management',
      description: 'Full supervision from concept to completion with timeline guarantee.',
    },
  ],

  // Design Categories
  designCategories: [
    'Bedroom',
    'Kitchen',
    'Bathroom',
    'Sofa',
    'Door',
    'Almari',
    'Hall',
    'Office',
    'Living Room',
    'Dining Room',
    'Modular Kitchen',
    'Wardrobe',
    'Interior Decoration',
    'Furniture Design',
  ],

  // Pricing Plans
  pricing: [
    {
      name: 'Starter',
      price: '₹50,000',
      period: 'Base Package',
      description: 'Perfect for small spaces and consultations',
      features: [
        '2D Floor Plan Design',
        'Color & Style Consultation',
        '1 Revision Round',
        'Material Suggestions',
        'Email Support',
      ],
    },
    {
      name: 'Professional',
      price: '₹1,50,000',
      period: 'Most Popular',
      description: 'Ideal for complete room renovations',
      features: [
        '3D Visualization',
        'Complete Design Package',
        'Furniture & Fixture Selection',
        '3 Revision Rounds',
        'Site Visits (2)',
        'Priority Support',
        'Material + Contractor Coordination',
      ],
      isPopular: true,
    },
    {
      name: 'Premium',
      price: '₹3,00,000+',
      period: 'Full Home Package',
      description: 'Comprehensive solution for entire properties',
      features: [
        'Complete Home Design',
        'Premium 3D Visualizations',
        'Luxury Material Selection',
        '5 Revision Rounds',
        'Unlimited Site Visits',
        '24/7 Support',
        'Full Project Management',
        'Post-Execution Support',
      ],
    },
  ],

  // Business Hours
  businessHours: {
    monday_friday: '9:00 AM - 6:00 PM',
    saturday: '10:00 AM - 5:00 PM',
    sunday: 'Closed',
  },

  // Social Media Links
  social: {
    facebook: '#',
    instagram: '#',
    linkedin: '#',
    twitter: '#',
  },

  // SEO
  seo: {
    title: 'Ambiance Makers - Premium Interior Design',
    description: 'Transform your space with Ambiance Makers - Premium interior design services for kitchens, bedrooms, offices, and more.',
    keywords: 'interior design, home decoration, furniture design, kitchen design, bedroom design, office design',
  },
};

export default siteConfig;
