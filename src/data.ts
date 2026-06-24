import { Project, Experience, Skill } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Sistema E-commerce B2B',
    description: 'Plataforma integral para gestión de inventario a gran escala, con panel de control en tiempo real y arquitectura orientada a eventos.',
    technologies: ['React', 'Node.js', 'PostgreSQL'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCBanQP2B9LRptiRgew0Gkp1M0t7WqZAqUUF1_pYz69AdUd3pWNuJISKZUCIgANpFBeXz9iLDwMWxxcmS8448-y5e-3WLE1wZ4Evt5JIdH4q45pILdzMK-A5RU47SIJVEtJBsiEh7PuOShiNKGnVGsy2sQxEzJEV1J4XS7RcPt9-2VqoQBaVtdP-W3ItEjNEtQoedlRTo7RWx7SJmynzHkCb8CSCpB_Flf_LFAW6ihYt21ebmISCZc8WueY8WUay6JPeNRfNYlMBY',
    projectUrl: '#',
    date: 'Oct 2023'
  },
  {
    id: '2',
    title: 'Plataforma Educación IA',
    description: 'Entorno de aprendizaje adaptativo impulsado por IA que personaliza el currículo según el ritmo y estilo del usuario en tiempo real.',
    technologies: ['Next.js', 'Python', 'Tailwind'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlsS04f2Cfl0p33JQbGLqUCKf5y2StGC-aCKLO8szTD36LlaZnnlL2uBgpMqE43cx3EHyyrnbnVMnoTTGcNe-2QzGmhCQHwK2WgK6lfGPpIbADr_l82s-CIu_Dt0_sG5vIerWpYkn6gdRPcxyBIOGZo8n8t-ENnzBN_AXyHR1AxzO3HzJC6Arz33RCXOFxhb0z4Wl1P3bl1YZJ9cujW1YungvVA_3ld1NmBCMFQCDrrKc2v0HxUFvIGZSiwS-FS8yuEmQuwCp1H1M',
    projectUrl: '#',
    date: 'Jun 2023'
  },
  {
    id: '3',
    title: 'App Finanzas DeFi',
    description: 'Aplicación descentralizada para el análisis de portafolios criptográficos y ejecución de contratos inteligentes con baja latencia.',
    technologies: ['Vue.js', 'Solidity', 'Ethers.js'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDH9GZtGMXQ_9JYMiuBQ3UnUgrZDcrq1iUTmg0JEbskGbdYBSJZ5OPQoznFPAgFLR-veZcGyt2kSV0bPGi-jTvfjQamtWrDgvToCGoC1af5PTxWfNBtOCusxpPZpxD01kd2XrkXWmcnP6g1nKl5xrcWWgZdct09DLi-DUDSz4h8YOki0Nyy4_yjQFdVMm6KiXJjZFhSFYcDHMVF31fPinyRNryWXLyeXgl9DMs4v96wjEgBKsBkh99nTqsBansdYSeny6qZIgWW9OU',
    projectUrl: '#',
    date: 'Ago 2023'
  }
];

export const INITIAL_EXPERIENCES: Experience[] = [
  {
    id: 'exp-1',
    period: '2022 — Presente',
    role: 'Ingeniera de Software Senior',
    company: 'Nexus Tech Solutions',
    description: 'Liderazgo técnico en la arquitectura de microservicios para plataformas financieras. Implementación de interfaces de usuario complejas con React y optimización del rendimiento en el lado del servidor con Node.js, reduciendo los tiempos de carga en un 40%.'
  },
  {
    id: 'exp-2',
    period: '2019 — 2022',
    role: 'Desarrolladora Full-Stack',
    company: 'Agencia Digital Innova',
    description: 'Desarrollo de aplicaciones web personalizadas para clientes internacionales. Creación de sistemas de gestión de contenido headless y plataformas e-commerce altamente escalables.'
  }
];

export const TECHNICAL_LANGUAGES: string[] = [
  'JavaScript (ES6+)',
  'TypeScript',
  'React.js',
  'Next.js',
  'Node.js',
  'Tailwind CSS',
  'GraphQL',
  'PostgreSQL',
  'Docker',
  'Git'
];

export const SKILL_LEVELS: { name: string; percentage: number }[] = [
  { name: 'Desarrollo Web (Front & Back)', percentage: 95 },
  { name: 'Diseño UI/UX (Arquitectura)', percentage: 85 },
  { name: 'Integración y Desarrollo IA', percentage: 70 }
];
