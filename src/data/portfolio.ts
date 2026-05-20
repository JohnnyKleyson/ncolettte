import type { PortfolioOwner, Project, Gateway, PortfolioMetadata } from '@/types'

/**
 * Portfolio Metadata
 */
export const portfolioMetadata: PortfolioMetadata = {
  title: 'NCOLETTTE | Fotografia & Direção Criativa',
  description: 'Portfolio de fotografia e direção criativa - Editoriais, Branding e Projetos Criativos',
  keywords: ['fotografia', 'direção criativa', 'editorial', 'branding', 'moda'],
  author: 'NCOLETTTE',
  ogImage: {
    url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1200',
    alt: 'NCOLETTTE - Portfolio'
  }
}

/**
 * Portfolio Owner Information
 */
export const portfolioOwner: PortfolioOwner = {
  name: 'NCOLETTTE',
  role: 'Fotógrafa & Diretora Criativa',
  roleEn: 'Photographer & Creative Director',
  location: 'Brasil',
  locationEn: 'Natal/RN - Brazil',
  bio: [
    'Com mais de 8 anos de experiência, transformo visões em narrativas visuais impactantes.',
    'Especializada em fotografia de moda, retrato e direção criativa, desenvolvo projetos que conectam estética e estratégia.',
    'Meu trabalho abrange desde editoriais de moda até identidades visuais completas para marcas.',
    'Cada projeto é uma oportunidade de criar algo único e memorável.'
  ],
  bioEn: [
    'With over 8 years of experience, I transform visions into impactful visual narratives.',
    'Specialized in fashion photography, portraiture, and creative direction, I develop projects that connect aesthetics and strategy.',
    'My work spans from fashion editorials to complete visual identities for brands.',
    'Each project is an opportunity to create something unique and memorable.'
  ],
  email: 'contato@NCOLETTTE.com',
  phone: '+55 11 99999-9999',
  social: [
    {
      platform: 'Instagram',
      url: 'https://instagram.com/NCOLETTTE',
      icon: 'mdi-instagram'
    },
    {
      platform: 'Behance',
      url: 'https://behance.net/NCOLETTTE',
      icon: 'mdi-behance'
    },
    {
      platform: 'LinkedIn',
      url: 'https://linkedin.com/in/NCOLETTTE',
      icon: 'mdi-linkedin'
    },
    {
      platform: 'Pinterest',
      url: 'https://pinterest.com/NCOLETTTE',
      icon: 'mdi-pinterest'
    }
  ],
  skills: [
    { id: '1', name: 'Fotografia de Moda', nameEn: 'Fashion Photography', category: 'Photography' },
    { id: '2', name: 'Retrato', nameEn: 'Portrait', category: 'Photography' },
    { id: '3', name: 'Editorial', nameEn: 'Editorial', category: 'Photography' },
    { id: '4', name: 'Direção Criativa', nameEn: 'Creative Direction', category: 'Creative' },
    { id: '5', name: 'Direção de Arte', nameEn: 'Art Direction', category: 'Creative' },
    { id: '6', name: 'Identidade Visual', nameEn: 'Visual Identity', category: 'Branding' },
    { id: '7', name: 'Branding', nameEn: 'Branding', category: 'Branding' },
    { id: '8', name: 'Pós-produção', nameEn: 'Post-production', category: 'Technical' },
    { id: '9', name: 'Color Grading', nameEn: 'Color Grading', category: 'Technical' }
  ],
  profileImage: {
    url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800',
    alt: 'NCOLETTTE - Fotógrafa'
  }
}

/**
 * Gateway navigation items
 */
export const gateways: Gateway[] = [
  {
    id: 'gateway-editoriais',
    title: 'Moda & Sombra',
    titleEn: 'Fashion & Shadow',
    subtitle: 'Editoriais',
    subtitleEn: 'Editorials',
    description: 'Explore editoriais de moda e editoriais conceituais',
    descriptionEn: 'Explore fashion editorials and conceptual editorials',
    route: '/editoriais',
    image: {
      url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200',
      alt: 'Editorial de Moda'
    },
    order: 1
  },
  {
    id: 'gateway-criativos',
    title: 'Visão & Conceito',
    titleEn: 'Vision & Concept',
    subtitle: 'Direção Criativa',
    subtitleEn: 'Creative Direction',
    description: 'Projetos de direção criativa e identidade visual',
    descriptionEn: 'Creative direction and visual identity projects',
    route: '/criativos',
    image: {
      url: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=1200',
      alt: 'Direção Criativa'
    },
    order: 2
  }
]

/**
 * Editorial Projects
 */
export const editorialProjects: Project[] = [
  {
    id: 'editorial-1',
    title: 'Ethereal Dreams',
    titleEn: 'Ethereal Dreams',
    category: 'editorial',
    year: 2024,
    description: 'Editorial de moda capturando a essência dos sonhos e a delicadeza do movimento fluido.',
    descriptionEn: 'Fashion editorial capturing the essence of dreams and the fluidity of delicate movement.',
    magazine: 'Vogue Brasil',
    photographer: 'NCOLETTTE',
    model: 'Ana Silva',
    styling: 'Maria Santos',
    featured: true,
    tags: ['fashion', 'editorial', 'portrait'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200',
        alt: 'Ethereal Dreams - Cover',
        lazy: true
      },
      {
        url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800',
        alt: 'Ethereal Dreams - Editorial 1',
        lazy: true
      },
      {
        url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800',
        alt: 'Ethereal Dreams - Editorial 2',
        lazy: true
      }
    ]
  },
  {
    id: 'editorial-2',
    title: 'Urban Shadows',
    titleEn: 'Urban Shadows',
    category: 'editorial',
    year: 2024,
    description: 'Explorando a intersecção entre moda urbana e a arquitetura contemporânea.',
    descriptionEn: 'Exploring the intersection between urban fashion and contemporary architecture.',
    magazine: 'Elle Brasil',
    photographer: 'NCOLETTTE',
    model: 'Julia Costa',
    styling: 'Pedro Almeida',
    featured: true,
    tags: ['urban', 'contemporary', 'architecture'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200',
        alt: 'Urban Shadows - Cover',
        lazy: true
      },
      {
        url: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800',
        alt: 'Urban Shadows - Editorial 1',
        lazy: true
      },
      {
        url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800',
        alt: 'Urban Shadows - Editorial 2',
        lazy: true
      }
    ]
  },
  {
    id: 'editorial-3',
    title: 'Minimalist Soul',
    titleEn: 'Minimalist Soul',
    category: 'editorial',
    year: 2023,
    description: 'Uma celebração do minimalismo e da beleza na simplicidade.',
    descriptionEn: 'A celebration of minimalism and beauty in simplicity.',
    magazine: 'Harper\'s Bazaar',
    photographer: 'NCOLETTTE',
    model: 'Carla Oliveira',
    styling: 'João Mendes',
    featured: false,
    tags: ['minimal', 'portrait', 'beauty'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=1200',
        alt: 'Minimalist Soul - Cover',
        lazy: true
      },
      {
        url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800',
        alt: 'Minimalist Soul - Editorial 1',
        lazy: true
      }
    ]
  },
  {
    id: 'editorial-4',
    title: 'Noir Mystique',
    titleEn: 'Noir Mystique',
    category: 'editorial',
    year: 2023,
    description: 'Fotografia em preto e branco explorando sombras e mistérios.',
    descriptionEn: 'Black and white photography exploring shadows and mysteries.',
    magazine: 'Marie Claire',
    photographer: 'NCOLETTTE',
    model: 'Bruna Lima',
    styling: 'Lucas Fernandes',
    featured: false,
    tags: ['noir', 'b&w', 'dramatic'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=1200',
        alt: 'Noir Mystique - Cover',
        lazy: true
      },
      {
        url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
        alt: 'Noir Mystique - Editorial 1',
        lazy: true
      }
    ]
  },
  {
    id: 'editorial-5',
    title: 'Golden Hour',
    titleEn: 'Golden Hour',
    category: 'editorial',
    year: 2023,
    description: 'Capturando a luz mágica do horário dourado em ensaio ao ar livre.',
    descriptionEn: 'Capturing the magical light of golden hour in outdoor shoot.',
    magazine: 'GQ Brasil',
    photographer: 'NCOLETTTE',
    model: 'Paulo Santos',
    styling: 'Ana Rodrigues',
    featured: false,
    tags: ['golden-hour', 'outdoor', 'natural-light'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1200',
        alt: 'Golden Hour - Cover',
        lazy: true
      },
      {
        url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
        alt: 'Golden Hour - Editorial 1',
        lazy: true
      }
    ]
  }
]

/**
 * Creative Projects
 */
export const creativeProjects: Project[] = [
  {
    id: 'creative-1',
    title: 'ÁRSED',
    titleEn: 'ÁRSED',
    category: 'creative',
    year: 2024,
    description: 'Direção criativa completa para marca de moda de luxo, incluindo campanha visual e estratégia de posicionamento.',
    descriptionEn: 'Complete creative direction for luxury fashion brand, including visual campaign and positioning strategy.',
    client: 'ÁRSED',
    role: ['Creative Direction', 'Art Direction', 'Photography'],
    deliverables: ['Visual Campaign', 'Brand Guidelines', 'Social Media Assets', 'Lookbook'],
    featured: true,
    tags: ['luxury', 'fashion', 'creative-direction'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1558769132-cb1aea1c8dde?w=1600',
        alt: 'ÁRSED - Campaign',
        lazy: true
      },
      {
        url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200',
        alt: 'ÁRSED - Brand',
        lazy: true
      }
    ]
  },
  {
    id: 'creative-2',
    title: 'Festival TAPA',
    titleEn: 'TAPA Festival',
    category: 'creative',
    year: 2024,
    description: 'Identidade visual completa para festival de artes e performances, incluindo design de materiais e experiência visual.',
    descriptionEn: 'Complete visual identity for arts and performance festival, including material design and visual experience.',
    client: 'Festival TAPA',
    role: ['Art Direction', 'Visual Identity', 'Graphic Design'],
    deliverables: ['Logo Design', 'Visual Identity System', 'Marketing Materials', 'Stage Design'],
    featured: true,
    tags: ['festival', 'visual-identity', 'art-direction'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=1600',
        alt: 'Festival TAPA - Identity',
        lazy: true
      },
      {
        url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1200',
        alt: 'Festival TAPA - Experience',
        lazy: true
      }
    ]
  }
]

/**
 * Branding Projects
 */
export const brandingProjects: Project[] = [
  {
    id: 'branding-1',
    title: 'Humanité',
    titleEn: 'Humanité',
    category: 'branding',
    year: 2024,
    description: 'Identidade visual completa para marca de cosméticos naturais e sustentáveis.',
    descriptionEn: 'Complete visual identity for natural and sustainable cosmetics brand.',
    client: 'Humanité',
    services: ['Visual Identity', 'Packaging Design', 'Brand Guidelines', 'Photography'],
    brandElements: ['Logo', 'Color Palette', 'Typography', 'Packaging', 'Stationery'],
    featured: true,
    tags: ['cosmetics', 'sustainable', 'minimal'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=1200',
        alt: 'Humanité - Branding',
        lazy: true
      },
      {
        url: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=800',
        alt: 'Humanité - Packaging',
        lazy: true
      },
      {
        url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800',
        alt: 'Humanité - Products',
        lazy: true
      }
    ]
  },
  {
    id: 'branding-2',
    title: 'NOIR Studio',
    titleEn: 'NOIR Studio',
    category: 'branding',
    year: 2024,
    description: 'Branding para estúdio de arquitetura contemporânea.',
    descriptionEn: 'Branding for contemporary architecture studio.',
    client: 'NOIR Studio',
    services: ['Visual Identity', 'Brand Strategy', 'Web Design'],
    brandElements: ['Logo', 'Color Palette', 'Typography', 'Website'],
    featured: false,
    tags: ['architecture', 'contemporary', 'minimal'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200',
        alt: 'NOIR Studio - Branding',
        lazy: true
      }
    ]
  },
  {
    id: 'branding-3',
    title: 'Bloom Floricultura',
    titleEn: 'Bloom Flower Shop',
    category: 'branding',
    year: 2023,
    description: 'Identidade visual para floricultura de luxo.',
    descriptionEn: 'Visual identity for luxury flower shop.',
    client: 'Bloom',
    services: ['Visual Identity', 'Packaging', 'Social Media'],
    brandElements: ['Logo', 'Color Palette', 'Typography', 'Packaging'],
    featured: false,
    tags: ['floral', 'luxury', 'elegant'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=1200',
        alt: 'Bloom - Branding',
        lazy: true
      }
    ]
  },
  {
    id: 'branding-4',
    title: 'Café Origem',
    titleEn: 'Café Origem',
    category: 'branding',
    year: 2023,
    description: 'Branding para cafetería especializada em grãos de origem.',
    descriptionEn: 'Branding for specialty coffee shop focused on single-origin beans.',
    client: 'Café Origem',
    services: ['Visual Identity', 'Packaging', 'Interior Design'],
    brandElements: ['Logo', 'Color Palette', 'Typography', 'Packaging', 'Menu Design'],
    featured: false,
    tags: ['coffee', 'specialty', 'minimal'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200',
        alt: 'Café Origem - Branding',
        lazy: true
      }
    ]
  },
  {
    id: 'branding-5',
    title: 'Velvet Lounge',
    titleEn: 'Velvet Lounge',
    category: 'branding',
    year: 2023,
    description: 'Identidade visual para bar lounge noturno.',
    descriptionEn: 'Visual identity for night lounge bar.',
    client: 'Velvet Lounge',
    services: ['Visual Identity', 'Menu Design', 'Ambient Design'],
    brandElements: ['Logo', 'Color Palette', 'Typography', 'Menu', 'Signage'],
    featured: false,
    tags: ['hospitality', 'nightlife', 'luxury'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1200',
        alt: 'Velvet Lounge - Branding',
        lazy: true
      }
    ]
  },
  {
    id: 'branding-6',
    title: 'Aurora Wellness',
    titleEn: 'Aurora Wellness',
    category: 'branding',
    year: 2023,
    description: 'Branding para centro de bem-estar e spa.',
    descriptionEn: 'Branding for wellness center and spa.',
    client: 'Aurora Wellness',
    services: ['Visual Identity', 'Brand Strategy', 'Stationery'],
    brandElements: ['Logo', 'Color Palette', 'Typography', 'Stationery'],
    featured: false,
    tags: ['wellness', 'spa', 'calm'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200',
        alt: 'Aurora Wellness - Branding',
        lazy: true
      }
    ]
  }
]

/**
 * All projects combined
 */
export const allProjects: Project[] = [
  ...editorialProjects,
  ...creativeProjects,
  ...brandingProjects
]
