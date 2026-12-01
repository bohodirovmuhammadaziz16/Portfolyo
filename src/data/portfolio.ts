export type ProjectFilterCategory =
  | 'All'
  | 'Web Design'
  | 'Automotive'
  | 'E-commerce'
  | 'Healthcare'
  | 'Entertainment';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  filters: Exclude<ProjectFilterCategory, 'All'>[];
  url: string;
  hostname: string;
  description: string;
  technologies: string[];
  image?: string;
  artworkVariant?: 'personal' | 'creative' | 'pharmacy' | 'plate' | 'hospital' | 'marvel';
}

export interface SkillItem {
  id: 'html5' | 'css3' | 'scss' | 'javascript';
  name: string;
  code: string;
  summary: string;
  capabilities: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const DEVELOPER_INFO = {
  fullName: 'Bohodirov Muhammadaziz',
  shortName: 'Muhammadaziz',
  brandMark: 'M.',
  brandName: 'MUHAMMADAZIZ',
  role: 'Frontend Developer',
  subtitle: 'Frontend Developer | Creative Web Designer',
  availabilityLabel: 'Available for Creative Projects',
  heroHeadline: 'Crafting Digital Experiences Through Code & Creativity.',
  heroNameHighlight: "I'm Muhammadaziz.",
  heroDescription:
    'I build modern, responsive, and interactive websites with a focus on clean design, smooth interactions, and exceptional user experiences.',
  aboutHeading: 'Behind The Code.',
  aboutIntro:
    "I'm Bohodirov Muhammadaziz, a frontend developer passionate about creating beautiful and functional digital experiences. I enjoy experimenting with modern interfaces, exploring creative web design concepts, and turning ideas into real websites.",
  aboutDescription:
    'I am Bohodirov Muhammadaziz, a passionate Frontend Developer who enjoys transforming creative ideas into modern, interactive, and visually appealing web experiences. I specialize in building responsive websites with clean layouts, elegant interfaces, smooth animations, and attention to detail. I continuously explore new design approaches and improve my frontend development skills through practical projects.',
  creativeFocus: [
    'Responsive Web Architecture',
    'Glassmorphism & Depth Systems',
    'Smooth Micro-Interactions',
    'Clean Semantic Markup',
  ],
  copyright: '© 2026 Bohodirov Muhammadaziz. All Rights Reserved.',
  footerTagline: 'Designed & Developed with creativity and code.',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const;

export const SKILLS: SkillItem[] = [
  {
    id: 'html5',
    name: 'HTML5',
    code: '01',
    summary: 'Structural clarity and semantic precision across every viewport.',
    capabilities: [
      'Semantic HTML',
      'Accessible structure',
      'Modern web standards',
    ],
  },
  {
    id: 'css3',
    name: 'CSS3',
    code: '02',
    summary: 'Spatial geometry, fluid typography, and GPU-composited motion.',
    capabilities: [
      'Responsive layouts',
      'Flexbox and Grid',
      'Advanced styling',
      'CSS animations',
    ],
  },
  {
    id: 'scss',
    name: 'SCSS / SASS',
    code: '03',
    summary: 'Scalable token architectures and maintainable stylesheet systems.',
    capabilities: [
      'Variables',
      'Nesting',
      'Mixins',
      'Modular styling',
    ],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    code: '04',
    summary: 'Interactive logic, state transitions, and responsive DOM architecture.',
    capabilities: [
      'ES6+',
      'DOM manipulation',
      'Event handling',
      'Interactive interfaces',
    ],
  },
];

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  'All',
  'Web Design',
  'Automotive',
  'E-commerce',
  'Healthcare',
  'Entertainment',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'gaming-website',
    index: '01',
    title: 'Gaming Website',
    category: 'Gaming / Interactive Website',
    filters: ['Entertainment', 'Web Design'],
    url: 'https://oyin-7xnt.netlify.app/',
    hostname: 'oyin-7xnt.netlify.app',
    description:
      'Interactive gaming platform landing experience featuring dynamic visual hierarchy, responsive grid sections, and crisp interface transitions.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    image: '/src/assets/images/project_gaming_1796118619911.jpg',
  },
  {
    id: 'personal-website',
    index: '02',
    title: 'Personal Website',
    category: 'Personal Website',
    filters: ['Web Design'],
    url: 'https://muhammadaziz-hwnr.netlify.app',
    hostname: 'muhammadaziz-hwnr.netlify.app',
    description:
      'Personal web showcase centered on minimalist typography, clean section flow, and responsive multi-device presentation.',
    technologies: ['HTML5', 'SCSS', 'JavaScript'],
    artworkVariant: 'personal',
  },
  {
    id: 'smartphone-website',
    index: '03',
    title: 'Smartphone Website',
    category: 'Technology / E-commerce',
    filters: ['E-commerce'],
    url: 'https://telfonlar-lq10.netlify.app',
    hostname: 'telfonlar-lq10.netlify.app',
    description:
      'Modern smartphone catalog and storefront layout highlighting flagship devices, structured specs, and intuitive browsing.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    image: '/src/assets/images/project_smartphone_1796118619918.jpg',
  },
  {
    id: 'bmw-website',
    index: '04',
    title: 'BMW Website',
    category: 'Automotive / Landing Page',
    filters: ['Automotive', 'Web Design'],
    url: 'https://bmw-wjq7.netlify.app',
    hostname: 'bmw-wjq7.netlify.app',
    description:
      'Editorial automotive showcase built to present luxury vehicle lines, clean visual framing, and responsive specification cards.',
    technologies: ['HTML5', 'SCSS', 'CSS3'],
    image: '/src/assets/images/project_bmw_1796118620920.jpg',
  },
  {
    id: 'nature-website',
    index: '05',
    title: 'Nature Website',
    category: 'Nature / Creative Website',
    filters: ['Web Design'],
    url: 'https://nature-v2kl.netlify.app',
    hostname: 'nature-v2kl.netlify.app',
    description:
      'Atmospheric environmental showcase pairing serene landscape composition with balanced editorial typography and fluid spacing.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    image: '/src/assets/images/project_nature_1796118621458.jpg',
  },
  {
    id: 'creative-web-project',
    index: '06',
    title: 'Creative Web Project',
    category: 'Web Development',
    filters: ['Web Design'],
    url: 'https://8au0.netlify.app/',
    hostname: '8au0.netlify.app',
    description:
      'Experimental frontend web study exploring structured layouts, interactive elements, and modern responsive styling.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    artworkVariant: 'creative',
  },
  {
    id: 'pharmacy-website',
    index: '07',
    title: 'Pharmacy Website',
    category: 'Healthcare / Pharmacy',
    filters: ['Healthcare'],
    url: 'https://dorixona-ns1d.netlify.app',
    hostname: 'dorixona-ns1d.netlify.app',
    description:
      'Accessible pharmacy interface designed for clear medication discovery, structured categories, and trustworthy healthcare presentation.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    artworkVariant: 'pharmacy',
  },
  {
    id: 'vehicle-license-plate',
    index: '08',
    title: 'Vehicle License Plate Website',
    category: 'Automotive / Digital Service',
    filters: ['Automotive'],
    url: 'https://avto-raqam-6rum.netlify.app',
    hostname: 'avto-raqam-6rum.netlify.app',
    description:
      'Digital automotive plate showcase featuring structured number formatting, clean service layout, and interactive filtering.',
    technologies: ['HTML5', 'SCSS', 'JavaScript'],
    artworkVariant: 'plate',
  },
  {
    id: 'hospital-website',
    index: '09',
    title: 'Hospital Website',
    category: 'Healthcare / Medical',
    filters: ['Healthcare'],
    url: 'https://shifoxona-mba9.netlify.app',
    hostname: 'shifoxona-mba9.netlify.app',
    description:
      'Medical center web portal structured around clear departmental navigation, calm visual hierarchy, and patient-friendly layout.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    artworkVariant: 'hospital',
  },
  {
    id: 'mens-fashion-store',
    index: '10',
    title: "Men's Fashion Store",
    category: 'Fashion / E-commerce',
    filters: ['E-commerce'],
    url: 'https://erkaklar-kiyim-dokoni-xzzs.netlify.app',
    hostname: 'erkaklar-kiyim-dokoni-xzzs.netlify.app',
    description:
      'Editorial menswear storefront presenting curated apparel collections, clean product cards, and mobile-ready shopping navigation.',
    technologies: ['HTML5', 'SCSS', 'JavaScript'],
    image: '/src/assets/images/project_fashion_1796118621903.jpg',
  },
  {
    id: 'marvel-movies-website',
    index: '11',
    title: 'Marvel Movies Website',
    category: 'Entertainment / Movies',
    filters: ['Entertainment'],
    url: 'https://marvel-kinolari.netlify.app',
    hostname: 'marvel-kinolari.netlify.app',
    description:
      'Cinema showcase built around bold widescreen film cards, responsive media galleries, and smooth interactive browsing.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    artworkVariant: 'marvel',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understanding the idea, purpose, and requirements.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Creating a visually balanced and intuitive interface.',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Writing clean HTML, CSS, SCSS, and JavaScript.',
  },
  {
    number: '04',
    title: 'Refine',
    description: 'Testing responsiveness, interactions, and user experience.',
  },
];
