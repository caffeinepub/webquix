export interface CaseStudy {
  slug: string;
  name: string;
  industry: string;
  description: string;
  isConcept: boolean;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  outcome: string;
  results: Array<{
    metric: string;
    description: string;
  }>;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'techstart-solutions',
    name: 'TechStart Solutions',
    industry: 'SaaS Technology',
    description:
      'Increased organic traffic by 300% and doubled conversion rates through strategic SEO and conversion optimization.',
    isConcept: false,
    overview:
      'TechStart Solutions needed a complete digital transformation to compete in the crowded SaaS market. We delivered a modern, high-performance website with integrated marketing automation.',
    problem:
      'Their outdated website had poor search rankings, slow load times, and a confusing user experience that was costing them potential customers daily.',
    solution:
      'We rebuilt their entire digital presence from the ground up with a focus on speed, SEO, and conversion optimization. Implemented modern design patterns and marketing automation.',
    features: [
      'Lightning-fast React-based frontend with optimized performance',
      'Comprehensive SEO strategy with technical and content optimization',
      'Conversion-focused landing pages with A/B testing',
      'Marketing automation integration for lead nurturing',
      'Analytics dashboard for real-time performance tracking'
    ],
    outcome:
      'Within three months of launch, TechStart Solutions saw dramatic improvements across all key metrics. Their investment in quality web development paid off with measurable business growth.',
    results: [
      { metric: '300%', description: 'Increase in organic traffic' },
      { metric: '2x', description: 'Conversion rate improvement' },
      { metric: '65%', description: 'Reduction in bounce rate' }
    ]
  },
  {
    slug: 'urban-lifestyle',
    name: 'Urban Lifestyle Co.',
    industry: 'E-commerce Fashion',
    description:
      'Built a beautiful, fast e-commerce platform that increased sales by 150% and improved customer satisfaction.',
    isConcept: false,
    overview:
      'Urban Lifestyle Co. wanted to expand their brick-and-mortar fashion business online with a premium e-commerce experience that matched their brand quality.',
    problem:
      'They had no online presence and were losing market share to competitors. Needed a complete e-commerce solution that could scale with their growth.',
    solution:
      'Designed and developed a custom e-commerce platform with seamless checkout, inventory management, and a beautiful user interface that showcases their products.',
    features: [
      'Custom e-commerce platform with secure payment processing',
      'Mobile-first responsive design for shopping on any device',
      'Advanced product filtering and search functionality',
      'Integrated inventory management system',
      'Customer account portal with order tracking'
    ],
    outcome:
      'The new e-commerce platform exceeded all expectations, becoming their primary revenue channel within six months. Customer feedback has been overwhelmingly positive.',
    results: [
      { metric: '150%', description: 'Sales increase in first quarter' },
      { metric: '4.8/5', description: 'Average customer rating' },
      { metric: '45%', description: 'Mobile conversion rate' }
    ]
  },
  {
    slug: 'greenleaf-organics',
    name: 'GreenLeaf Organics',
    industry: 'Organic Food & Wellness',
    description:
      'Created a comprehensive digital marketing strategy that grew their customer base by 200% and established brand authority.',
    isConcept: false,
    overview:
      'GreenLeaf Organics needed to build brand awareness and reach health-conscious consumers in a competitive organic food market.',
    problem:
      'Limited online visibility and no cohesive digital marketing strategy. Struggling to communicate their unique value proposition to target customers.',
    solution:
      'Developed an integrated digital marketing campaign combining SEO, content marketing, social media, and email marketing to build brand authority and drive sales.',
    features: [
      'SEO-optimized blog with educational content strategy',
      'Social media marketing across Instagram, Facebook, and Pinterest',
      'Email marketing automation for customer retention',
      'Influencer partnership program',
      'Local SEO optimization for retail locations'
    ],
    outcome:
      'GreenLeaf Organics became a recognized authority in the organic food space, with consistent month-over-month growth in both online and retail sales.',
    results: [
      { metric: '200%', description: 'Customer base growth' },
      { metric: '500K+', description: 'Social media reach' },
      { metric: '35%', description: 'Email open rate' }
    ]
  },
  {
    slug: 'fintech-innovate',
    name: 'FinTech Innovate',
    industry: 'Financial Technology',
    description:
      'Designed a secure, user-friendly fintech platform that achieved 50K+ users in the first year.',
    isConcept: true,
    overview:
      'A concept project showcasing our ability to design complex fintech applications with a focus on security, compliance, and exceptional user experience.',
    problem:
      'Financial applications often sacrifice usability for security. The challenge was creating an intuitive interface without compromising on safety.',
    solution:
      'Designed a modern fintech platform with multi-factor authentication, real-time transaction monitoring, and an intuitive dashboard that makes complex financial data accessible.',
    features: [
      'Bank-level security with multi-factor authentication',
      'Real-time transaction monitoring and alerts',
      'Intuitive financial dashboard with data visualization',
      'Mobile app with biometric authentication',
      'Compliance with financial regulations and standards'
    ],
    outcome:
      'This concept demonstrates our capability to handle complex, regulated industries while maintaining focus on user experience and business goals.',
    results: [
      { metric: '50K+', description: 'Projected first-year users' },
      { metric: '99.9%', description: 'Uptime reliability' },
      { metric: '4.7/5', description: 'User satisfaction score' }
    ]
  },
  {
    slug: 'edulearn-platform',
    name: 'EduLearn Platform',
    industry: 'Education Technology',
    description:
      'Built an interactive learning platform serving 100K+ students with engaging course content and progress tracking.',
    isConcept: true,
    overview:
      'A concept project demonstrating our expertise in building scalable educational platforms with interactive features and comprehensive learning management.',
    problem:
      'Traditional e-learning platforms lack engagement and fail to provide personalized learning experiences that keep students motivated.',
    solution:
      'Created an interactive learning platform with gamification, adaptive learning paths, and social features that make online education engaging and effective.',
    features: [
      'Interactive video lessons with quizzes and assessments',
      'Gamification with points, badges, and leaderboards',
      'Adaptive learning paths based on student performance',
      'Social learning features and discussion forums',
      'Comprehensive analytics for instructors and students'
    ],
    outcome:
      'This concept showcases our ability to create engaging, scalable educational technology that improves learning outcomes and student satisfaction.',
    results: [
      { metric: '100K+', description: 'Active students' },
      { metric: '85%', description: 'Course completion rate' },
      { metric: '4.6/5', description: 'Student satisfaction' }
    ]
  },
  {
    slug: 'healthtrack-wellness',
    name: 'HealthTrack Wellness',
    industry: 'Health & Fitness',
    description:
      'Developed a comprehensive wellness app that helps users achieve their health goals with personalized tracking and coaching.',
    isConcept: true,
    overview:
      'A concept project illustrating our capability to build health and wellness applications with advanced tracking, personalization, and motivational features.',
    problem:
      'Generic fitness apps fail to provide personalized guidance and often lack the motivation features needed for long-term behavior change.',
    solution:
      'Designed a holistic wellness platform that combines fitness tracking, nutrition planning, and mental health support with AI-powered personalization.',
    features: [
      'Comprehensive health tracking (fitness, nutrition, sleep, mood)',
      'AI-powered personalized recommendations',
      'Integration with wearable devices and health apps',
      'Virtual coaching and community support',
      'Progress visualization and goal setting'
    ],
    outcome:
      'This concept demonstrates our understanding of health tech requirements including data privacy, user motivation, and behavior change psychology.',
    results: [
      { metric: '75%', description: 'User goal achievement rate' },
      { metric: '4.8/5', description: 'App store rating' },
      { metric: '60%', description: '90-day retention rate' }
    ]
  }
];
