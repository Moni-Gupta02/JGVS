/** Application-wide configuration from environment variables */
export const APP_CONFIG = {
  name: import.meta.env.VITE_APP_NAME || 'SAARK Philanthropy Foundation',
  tagline:
    import.meta.env.VITE_APP_TAGLINE ||
    'One Step Towards Change - Empowering Communities, Protecting Nature, Transforming Lives',
  registration:
    'Started in 2020 | Registered in 2023 as per Section 8 of the Companies Act, 2013',
  establishedYear: '2020',
  registeredYear: '2023',
  legalStatus: 'Registered under Section 8 (Non-Profit Company)',
  contact: {
    email: import.meta.env.VITE_CONTACT_EMAIL || 'info@saarkfoundation.org',
    phone: import.meta.env.VITE_CONTACT_PHONE || '+91-9876543210',
    address:
      import.meta.env.VITE_CONTACT_ADDRESS ||
      'SAARK Foundation, New Delhi, India',
  },
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
};

export const SOCIAL_LINKS = [
  { name: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
  { name: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
  { name: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  { name: 'YouTube', href: 'https://youtube.com', icon: 'youtube' },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
];

export const TOP_BAR_LINKS = [
  { label: 'Started 2020 • Regd. 2023 (Section 8)', path: '/about' },
  { label: 'News & Events', path: '/media/news' },
  { label: 'Careers', path: '/careers' },
  { label: 'Resources', path: '/resources' },
];

export const NAV_LINKS = [
  { label: 'HOME', path: '/' },
  { label: 'ABOUT US', path: '/about' },
  {
    label: 'OUR PROGRAMS',
    path: '/programs',
    children: [
      { label: 'Scholarship Program', path: '/programs/scholarship' },
      { label: 'Education & Skill Development', path: '/programs/education' },
      { label: 'Child Care & Protection', path: '/programs/child-care' },
      { label: 'Women Empowerment', path: '/programs/women-empowerment' },
      { label: 'Healthcare & Nutrition', path: '/programs/healthcare' },
      { label: 'Sustainable Agriculture', path: '/programs/agriculture' },
      { label: 'Herbs & Spices Mission', path: '/programs/herbs' },
      { label: 'Livestock Development', path: '/programs/livestock' },
      { label: 'Fisheries Development', path: '/programs/fisheries' },
      { label: 'Aquatic Biodiversity', path: '/programs/aquatic' },
      { label: 'Environment & Climate', path: '/programs/environment' },
    ],
  },
  { label: 'PROJECTS', path: '/projects' },
  { label: 'IMPACT', path: '/impact' },
  {
    label: 'GET INVOLVED',
    path: '/get-involved',
    children: [
      { label: 'Donate', path: '/donor/donate' },
      { label: 'Apply for Grant', path: '/grants' },
      { label: 'Volunteer', path: '/volunteer/register' },
      { label: 'Fundraise', path: '/get-involved/fundraise' },
      { label: 'Internship', path: '/get-involved/internship' },
    ],
  },
  { label: 'PARTNERS', path: '/partners' },
  { label: 'MEDIA', path: '/media' },
  { label: 'CONTACT US', path: '/contact' },
];

export const PORTAL_LINKS = [
  {
    title: 'Donor Portal',
    path: '/donor',
    items: [
      { label: 'Online Donation', path: '/donor/donate' },
      { label: 'Tax Receipt', path: '/donor/tax-receipt' },
    ],
  },
  {
    title: 'Volunteer Portal',
    path: '/volunteer',
    items: [
      { label: 'Registration', path: '/volunteer/register' },
      { label: 'Internship Application', path: '/volunteer/internship' },
      { label: 'Training', path: '/volunteer/training' },
      { label: 'Assignments', path: '/volunteer/assignments' },
      { label: 'Certificates', path: '/volunteer/certificates' },
    ],
  },
  {
    title: 'Beneficiary Portal',
    path: '/beneficiary',
    items: [
      { label: 'Family Profile', path: '/beneficiary/profile' },
      { label: 'Program Tracking', path: '/beneficiary/tracking' },
      { label: 'Support Requests', path: '/beneficiary/support' },
      { label: 'Case Management', path: '/beneficiary/cases' },
    ],
  },
  {
    title: 'Farmer Portal',
    path: '/farmer',
    items: [
      { label: 'Crop Advisory', path: '/farmer/advisory' },
      { label: 'Training Videos', path: '/farmer/training' },
      { label: 'Market Linkages', path: '/farmer/market' },
      { label: 'Government Schemes', path: '/farmer/schemes' },
    ],
  },
  {
    title: 'Women SHG Portal',
    path: '/shg',
    items: [
      { label: 'Group Management', path: '/shg/groups' },
      { label: 'Savings Records', path: '/shg/savings' },
      { label: 'Enterprise Tracking', path: '/shg/enterprise' },
      { label: 'Capacity Building', path: '/shg/capacity' },
    ],
  },
  {
    title: 'Admin Dashboard',
    path: '/admin',
    items: [
      { label: 'Project Monitoring', path: '/admin/projects' },
      { label: 'Financial Management', path: '/admin/finance' },
      { label: 'HR Management', path: '/admin/hr' },
      { label: 'GIS Mapping', path: '/admin/gis' },
      { label: 'Impact Analytics', path: '/admin/analytics' },
      { label: 'Report Generation', path: '/admin/reports' },
    ],
  },
];

export const IMPACT_STATS = [
  { icon: 'users', value: '50,000+', label: 'Lives Impacted' },
  { icon: 'village', value: '500+', label: 'Villages Covered' },
  { icon: 'women', value: '5,000+', label: 'Women Empowered' },
  { icon: 'farmer', value: '1,000+', label: 'Farmers Trained' },
  { icon: 'herb', value: '100+', label: 'Herbal Gardens' },
  { icon: 'water', value: '50+', label: 'Water Bodies Conserved' },
  { icon: 'fish', value: '20+', label: 'Fisheries Projects' },
  { icon: 'sector', value: '10+', label: 'Development Sectors' },
];

export const FOCUS_AREAS = [
  {
    id: 'education',
    title: 'Education & Skill Development',
    image: '/images/indian-digital-students.jpg',
    path: '/programs/education',
    programs: ['Scholarship Program', 'Digital Education', 'Libraries', 'Career Guidance'],
  },
  {
    id: 'child-care',
    title: 'Child Care & Protection',
    image: '/images/indian-school-lunch.jpg',
    path: '/programs/child-care',
    programs: ['Child Rights', 'Nutrition', 'Counseling', 'Rehabilitation'],
  },
  {
    id: 'women',
    title: 'Women Empowerment',
    image: '/images/indian-women-shg.jpg',
    path: '/programs/women-empowerment',
    programs: ['SHG Formation', 'Entrepreneurship', 'Financial Literacy', 'Leadership Training'],
  },
  {
    id: 'healthcare',
    title: 'Healthcare & Nutrition',
    image: '/images/indian-healthcare.jpg',
    path: '/programs/healthcare',
    programs: ['Health Camps', 'Maternal Health', 'Telemedicine', 'Nutrition Support'],
  },
  {
    id: 'agriculture',
    title: 'Sustainable Agriculture',
    image: '/images/indian-farmer.jpg',
    path: '/programs/agriculture',
    programs: ['Organic Farming', 'Natural Farming', 'Hydroponics', 'FPO Promotion', 'Agri Business'],
  },
  {
    id: 'herbs',
    title: 'Herbs, Spices & Medicinal Plants',
    image: '/images/indian-herbs-women.jpg',
    path: '/programs/herbs',
    programs: ['Tulsi', 'Ashwagandha', 'Aloe Vera', 'Ginger', 'Turmeric', 'Herbal Processing'],
  },
  {
    id: 'fisheries',
    title: 'Fisheries & Aquatic Biodiversity',
    image: '/images/indian-fisheries.jpg',
    path: '/programs/fisheries',
    programs: ['Biofloc', 'Cage Culture', 'Fish Hatchery', 'Fish Feed'],
  },
  {
    id: 'environment',
    title: 'Environment & Climate Action',
    image: '/images/indian-environment.jpg',
    path: '/programs/environment',
    programs: ['Plantation', 'Water Conservation', 'Waste Management', 'Renewable Energy', 'Climate Awareness'],
  },
];

/* Flagship Programs matching SAARK Philanthropy Foundation Programme Points: 1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12 */
export const FLAGSHIP_PROGRAMS = [
  {
    id: 'childcare-plus',
    number: 1,
    title: 'SAARK ChildCARE+',
    subtitle: 'Every Child Safe, Healthy and Empowered',
    description:
      'Every Child Safe, Healthy and Empowered. Ensuring child protection, nutrition, early education, and safe childhood environments across rural communities.',
    image: '/images/indian-kids-school.jpg',
    icon: '👶',
    path: '/programs/childcare-plus',
    highlights: ['Child Safety & Rights', 'Nutritional Support', 'Early Childhood Education', 'Counseling & Welfare'],
  },
  {
    id: 'udaan',
    number: 2,
    title: 'SAARK UDAAN',
    subtitle: 'Adolescent Girls Empowerment Programme',
    description:
      'Adolescent Girls Empowerment Programme focusing on Health, Education, Safety, Life Skills, and Leadership for girls across underserved communities.',
    image: '/images/indian-schoolgirls-rural.jpg',
    icon: '🦋',
    path: '/programs/udaan',
    highlights: ['Health & Hygiene', 'Education Continuity', 'Safety Awareness', 'Skills & Leadership'],
  },
  {
    id: 'women-shg',
    number: 3,
    title: 'Women SHG',
    subtitle: 'Livelihood Credit Support Programme',
    description:
      'Livelihood Credit Support Programme advancing Financial Inclusion & Self-Reliance through community Self-Help Groups and micro-enterprises.',
    image: '/images/indian-women-shg.jpg',
    icon: '👩‍👩‍👧‍👧',
    path: '/programs/women-shg',
    highlights: ['Financial Inclusion', 'Micro-Credit Linkages', 'Enterprise Training', 'Self-Reliance'],
  },
  {
    id: 'nyay-path',
    number: 4,
    title: 'SAARK Nyay PATH',
    subtitle: 'Legal Support & Referral',
    description:
      'Legal Support & Referral initiative providing grassroots legal awareness, rights counseling, documentation help, and justice referrals.',
    image: '/images/indian-nyay-legal.jpg',
    icon: '⚖️',
    path: '/programs/nyay-path',
    highlights: ['Free Legal Awareness', 'Rights Advocacy', 'Documentation Assistance', 'Legal Aid Referrals'],
  },
  {
    id: 'agri-samriddhi',
    number: 5,
    title: 'SAARK AGRI-SAMRIDDHI',
    subtitle: 'Strengthening Women Groups for Sustainable Agriculture',
    description:
      'Strengthening Women Groups for Sustainable Agriculture through organic cultivation training, seed collectives, and farm-to-market linkages.',
    image: '/images/indian-farmer.jpg',
    icon: '🌱',
    path: '/programs/agri-samriddhi',
    highlights: ['Women Farmer Collectives', 'Organic Cultivation', 'Climate-Resilient Farming', 'Market Linkages'],
  },
  {
    id: 'biodiversity-plus',
    number: 7,
    title: 'SAARK BIODIVERSITY+',
    subtitle: 'Conservation for Greener Planet',
    description:
      'Conservation for Greener Planet through community-led native tree plantation, ecosystem restoration, and environmental stewardship.',
    image: '/images/indian-environment.jpg',
    icon: '🌳',
    path: '/programs/biodiversity-plus',
    highlights: ['Native Plantation Drives', 'Ecosystem Restoration', 'Water & Soil Care', 'Community Green Stewardship'],
  },
  {
    id: 'surakshit-path',
    number: 8,
    title: 'SURAKSHIT PATH',
    subtitle: 'Road Safety & Cyber Safety',
    description:
      'Road Safety & Cyber Safety awareness workshops equipping youth, school students, and citizens with safe mobility and digital security practices.',
    image: '/images/indian-digital-students.jpg',
    icon: '🚧',
    path: '/programs/surakshit-path',
    highlights: ['Road Safety Workshops', 'Cyber Hygiene & Safety', 'School Awareness Camps', 'Digital Literacy'],
  },
  {
    id: 'anandam',
    number: 9,
    title: 'SAARK ANANDAM',
    subtitle: 'Old Age Home',
    description:
      'Old Age Home offering dignified residential care, medical attention, nutritious meals, and compassionate community living for senior citizens.',
    image: '/images/indian-elders.jpg',
    icon: '🏡',
    path: '/programs/anandam',
    highlights: ['Dignified Senior Care', 'Regular Health Checkups', 'Nutritious Meals', 'Community Companionship'],
  },
  {
    id: 'nanhe-kadam',
    number: 10,
    title: 'SAARK NANHE KADAM',
    subtitle: 'Child Shelter Home',
    description:
      'Child Shelter Home providing safe residential care, schooling, emotional support, and holistic rehabilitation for vulnerable and orphaned children.',
    image: '/images/indian-school-lunch.jpg',
    icon: '🏠',
    path: '/programs/nanhe-kadam',
    highlights: ['Safe Shelter & Care', 'School Enrollment', 'Nutrition & Health', 'Holistic Rehabilitation'],
  },
  {
    id: 'herb-plus',
    number: 11,
    title: 'Herb Plus',
    subtitle: 'Health & Wellness',
    description:
      'Health & Wellness initiative promoting medicinal herb cultivation, traditional preventive healthcare, and community nutrition awareness.',
    image: '/images/indian-herbs-women.jpg',
    icon: '🌿',
    path: '/programs/herb-plus',
    highlights: ['Medicinal Plant Gardens', 'Herbal Wellness', 'Preventive Health Camps', 'Rural Livelihoods'],
  },
  {
    id: 'eco-fauna',
    number: 12,
    title: 'Eco-Fauna',
    subtitle: 'Wildlife & Nature Care',
    description:
      'Wildlife & Nature Care dedicated to protecting native fauna, conserving habitats, and promoting peaceful human-wildlife coexistence.',
    image: '/images/indian-wildlife.jpg',
    icon: '🦌',
    path: '/programs/eco-fauna',
    highlights: ['Wildlife Protection', 'Habitat Conservation', 'Community Awareness', 'Nature Care'],
  },
];

export const SCHOLARSHIP_PROGRAM = {
  title: 'SAARK Scholarship Program',
  tagline: 'Empowering Meritorious & Underserved Students Across India',
  description:
    'Financial assistance, learning kits, digital access, and mentorship for deserving students—helping children and adolescent girls stay in school and pursue higher education without financial barriers.',
  stats: [
    { value: '1,200+', label: 'Scholars Supported' },
    { value: '65%', label: 'Girl Child Recipients' },
    { value: '100%', label: 'Direct Fee & Kit Aid' },
  ],
  tracks: [
    {
      id: 'school-merit',
      icon: '📚',
      title: 'School Education Scholarship',
      badge: 'Classes 1 – 12',
      description:
        'Covers school tuition fees, textbooks, uniforms, and exam fees for children from economically weaker and rural families.',
    },
    {
      id: 'udaan-girls',
      icon: '🦋',
      title: 'SAARK UDAAN Girls Scholarship',
      badge: 'Adolescent Girls',
      description:
        'Dedicated support under SAARK UDAAN to prevent dropouts among adolescent girls and build academic & leadership confidence.',
    },
    {
      id: 'higher-vocational',
      icon: '🎓',
      title: 'Higher Education & Skill Grant',
      badge: 'College & ITI',
      description:
        'Tuition stipends and vocational training aid for college students, nursing/paramedical learners, and rural youth.',
    },
    {
      id: 'digital-stem',
      icon: '💻',
      title: 'Digital & STEM Learning Support',
      badge: 'Tech Access',
      description:
        'Provides study tablets, internet stipends, and coding/STEM mentorship for bright students in underserved districts.',
    },
  ],
  eligibility: [
    'Indian citizen currently enrolled in a recognized school, ITI, diploma, or undergraduate college.',
    'Annual family income below ₹3,00,000 (priority for rural households, single-parent families, and women-headed households).',
    'Consistent academic attendance (minimum 75%) or verified community need recommendation.',
    'Special priority for adolescent girls under SAARK UDAAN and children under SAARK ChildCARE+.',
  ],
  steps: [
    { title: 'Submit Application', description: 'Fill out the online SAARK Scholarship form with student & family details.' },
    { title: 'Document Verification', description: 'Our team verifies school enrollment, income certificate, and academic records.' },
    { title: 'Mentorship Interaction', description: 'Shortlisted students complete a brief interaction with the SPF Scholarship Panel.' },
    { title: 'Scholarship Disbursal', description: 'Direct fee payment to institution or study kit/stipend transfer to the scholar.' },
  ],
};

export const HERO_SLIDES = [
  {
    image: '/images/indian-kids-school.jpg',
    badgeIcon: '🤝',
    badge: 'TOGETHER FOR A BETTER TOMORROW',
    title: 'Building Sustainable Communities for',
    highlight: 'Future Generations',
    description:
      'SAARK Philanthropy Foundation works across education, healthcare, agriculture, women empowerment, and environmental conservation to create lasting change in rural India.',
  },
  {
    image: '/images/indian-farmer.jpg',
    badgeIcon: '🌾',
    badge: 'EMPOWERING RURAL FARMERS',
    title: 'Transforming Agriculture for',
    highlight: 'Sustainable Livelihoods',
    description:
      'Through organic farming, natural inputs, and market linkages, we help farmers increase yields while protecting the environment.',
  },
  {
    image: '/images/indian-women-shg.jpg',
    badgeIcon: '👩',
    badge: 'WOMEN LEADING CHANGE',
    title: 'Empowering Women Through',
    highlight: 'Collective Action',
    description:
      'Our SHG programs and entrepreneurship initiatives enable women to become leaders and economic contributors in their communities.',
  },
];

export const IMPACT_MAP_STATS = [
  { label: 'States', value: '26' },
  { label: 'Districts', value: '500+' },
  { label: 'Villages', value: '500+' },
  { label: 'Community Partners', value: '1000+' },
  { label: 'Funds Utilized', value: '95%' },
];

export const NEWS_ITEMS = [
  {
    id: 1,
    tagIcon: '🛡️',
    tag: 'Child Protection',
    date: 'Active Program',
    title: 'Working on Child Protection: Safe Spaces, Rights & Rehabilitation',
    description:
      'Providing child welfare, education access, prevention of child labor, psychological support, and safe shelter for children in vulnerable rural communities.',
    image: '/images/indian-school-lunch.jpg',
    path: '/programs/childcare-plus',
  },
  {
    id: 2,
    tagIcon: '🦋',
    tag: 'Girls Improvement',
    date: 'Active Program',
    title: 'Girls Improvement & Empowerment: Education & Life-Skills Mentorship',
    description:
      'Dedicated support for adolescent girls, including education scholarships, digital literacy, health & hygiene awareness, and leadership mentorship programs.',
    image: '/images/indian-schoolgirls-rural.jpg',
    path: '/programs/udaan',
  },
  {
    id: 3,
    tagIcon: '🤝',
    tag: 'Safeguarding',
    date: 'Active Program',
    title: 'Community Vigilance for Child Protection & Girl Child Well-being',
    description:
      'Grassroots village committees ensuring zero school dropout for girls, child rights safeguarding, and legal assistance for vulnerable families.',
    image: '/images/indian-nyay-legal.jpg',
    path: '/programs/nyay-path',
  },
];

export const SUCCESS_STORIES = [
  {
    id: 1,
    title: 'From Farmer to Entrepreneur',
    excerpt:
      'Meet Priya, who transformed her small farm into a thriving herbal products business, employing 15 women from her village.',
    image: '/images/indian-herbs-women.jpg',
    path: '/stories/priya-entrepreneur',
    featured: true,
  },
  {
    id: 2,
    title: "A Child's Dream Realized",
    image: '/images/indian-kids-school.jpg',
    path: '/stories/child-dream',
  },
  {
    id: 3,
    title: 'Village Water Revolution',
    image: '/images/indian-environment.jpg',
    path: '/stories/water-revolution',
  },
  {
    id: 4,
    title: 'Fisherfolk Success Story',
    image: '/images/indian-fisheries.jpg',
    path: '/stories/fisherfolk',
  },
];

export const PARTNERS = [
  { name: 'NABARD', logo: 'NABARD' },
  { name: 'NMPB', logo: 'NMPB' },
  { name: 'NFDB', logo: 'NFDB' },
  { name: 'UNDP', logo: 'UNDP' },
  { name: 'UNICEF', logo: 'UNICEF' },
  { name: 'World Vision', logo: 'World Vision' },
  { name: 'CARE', logo: 'CARE' },
  { name: 'CRS', logo: 'CRS' },
];

export const ABOUT_SECTIONS = {
  vision:
    'A world where every community thrives in harmony with nature, empowered with education, health, and sustainable livelihoods.',
  mission:
    'To empower rural and underserved communities through integrated programs in education, child protection, healthcare, sustainable agriculture, women empowerment, and environmental conservation.',
  values: [
    { icon: 'integrity', title: 'Integrity', description: 'Transparency and accountability in all our actions' },
    { icon: 'compassion', title: 'Compassion', description: 'Serving with empathy and respect for all' },
    { icon: 'sustainability', title: 'Sustainability', description: 'Creating lasting impact for future generations' },
    { icon: 'innovation', title: 'Innovation', description: 'Embracing new approaches to solve old challenges' },
    { icon: 'collaboration', title: 'Collaboration', description: 'Working together with communities and partners' },
  ],
  journey: [
    { year: '2020', event: 'Started operations with grassroots child protection, girls welfare, and rural support' },
    { year: '2023', event: 'Officially registered as per Section 8 of the Companies Act, 2013 (Non-Profit)' },
    { year: '2024', event: 'Expanded dedicated programs for Child Protection and Girls Improvement & Leadership' },
    { year: '2025', event: 'Scaled sustainable agriculture and herbal village missions across 100+ villages' },
    { year: '2026', event: 'Operating across 26 states with 1000+ community partners, impacting 50,000+ lives' },
  ],
};

export const FOOTER_QUICK_LINKS = [
  { label: 'About Us', path: '/about' },
  { label: 'Our Programs', path: '/programs' },
  { label: 'Projects', path: '/projects' },
  { label: 'Impact', path: '/impact' },
  { label: 'Careers', path: '/careers' },
  { label: 'Media', path: '/media' },
];

export const FOOTER_PROGRAM_LINKS = [
  { label: 'Scholarship Program', path: '/programs/scholarship' },
  { label: 'Education', path: '/programs/education' },
  { label: 'Child Protection', path: '/programs/child-care' },
  { label: 'Women Empowerment', path: '/programs/women-empowerment' },
  { label: 'Healthcare', path: '/programs/healthcare' },
  { label: 'Agriculture', path: '/programs/agriculture' },
  { label: 'Environment', path: '/programs/environment' },
];

export const FOOTER_INVOLVE_LINKS = [
  { label: 'Apply for Grant', path: '/grants' },
  { label: 'Volunteer', path: '/volunteer/register' },
  { label: 'Internship', path: '/get-involved/internship' },
  { label: 'Fundraise', path: '/get-involved/fundraise' },
  { label: 'Donate', path: '/donor/donate' },
];

export const GRANT_ORG_TYPES = [
  { value: '', label: 'Select type' },
  { value: 'ngo', label: 'NGO / Non-Profit' },
  { value: 'csr', label: 'CSR / Corporate' },
  { value: 'government', label: 'Government Agency' },
  { value: 'shg', label: 'Self-Help Group' },
  { value: 'individual', label: 'Individual' },
  { value: 'other', label: 'Other' },
];

export const GRANT_CATEGORIES = [
  { value: '', label: 'Select category' },
  { value: 'education', label: 'Education & Skill Development' },
  { value: 'child-care', label: 'Child Care & Protection' },
  { value: 'women', label: 'Women Empowerment' },
  { value: 'healthcare', label: 'Healthcare & Nutrition' },
  { value: 'agriculture', label: 'Sustainable Agriculture' },
  { value: 'herbs', label: 'Herbs & Medicinal Plants' },
  { value: 'fisheries', label: 'Fisheries & Aquaculture' },
  { value: 'environment', label: 'Environment & Climate Action' },
  { value: 'livelihood', label: 'Livelihood & Enterprise' },
];

export const GRANT_STEPS = [
  { title: 'Submit Application', description: 'Fill in your basic details and project overview.' },
  { title: 'Review', description: 'Our team evaluates eligibility within 7–10 business days.' },
  { title: 'Interview', description: 'Shortlisted applicants may be invited for a brief discussion.' },
  { title: 'Approval', description: 'Approved grants are disbursed in agreed milestones.' },
];

export * from './donation';
