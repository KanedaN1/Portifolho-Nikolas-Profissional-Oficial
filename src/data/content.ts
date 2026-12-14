export type Language = 'pt' | 'en';

export type PageId = 'home' | 'projects' | 'about' | 'contact' | 'info';

export type ProjectCategory = 'all' | 'web' | 'data';

export type ShaderMode = 'field' | 'topography';

export interface ProjectItem {
  id: string;
  title: string | Record<Language, string>;
  year: string;
  category: Exclude<ProjectCategory, 'all'>;
  role: Record<Language, string>;
  description: Record<Language, string>;
  techs: string[];
  liveUrl?: string;
  githubUrl?: string;
  isInternal?: boolean;
}

export interface CredentialItem {
  id: string;
  status: Record<Language, string>;
  title: Record<Language, string>;
  detail: Record<Language, string>;
}

export interface ExperienceItem {
  id: string;
  period: Record<Language, string>;
  role: Record<Language, string>;
  company: string;
  highlights: Record<Language, string[]>;
}

export interface SkillGroup {
  id: string;
  label: Record<Language, string>;
  items: string[];
}

export interface FaqEntry {
  q: Record<Language, string>;
  a: Record<Language, string>;
}

export const SITE_META = {
  name: 'Nikolas Cardoso',
  location: 'Santos, BR',
  copyright: '© Nikolas Cardoso',
  role: {
    pt: 'Engenheiro de Computação & Dev',
    en: 'Computer Engineer & Developer',
  },
  preloaderTag: {
    pt: 'Portfólio',
    en: 'Portfolio',
  },
  status: {
    pt: 'Disponível para projetos',
    en: 'Available for projects',
  },
} as const;

export const NAV_ITEMS: Array<{ id: PageId; label: Record<Language, string> }> = [
  { id: 'home', label: { pt: 'Início', en: 'Home' } },
  { id: 'projects', label: { pt: 'Projetos', en: 'Projects' } },
  { id: 'about', label: { pt: 'Sobre', en: 'About' } },
  { id: 'contact', label: { pt: 'Contato', en: 'Contact' } },
  { id: 'info', label: { pt: 'Info', en: 'Info' } },
];

export const HOME_STATEMENT: Record<Language, string[]> = {
  pt: [
    'Engenheiro de Computação',
    'nascido no Brasil.',
    'Acredito que dados,',
    'sistemas e design web',
    'podem operar como',
    'uma única arquitetura.',
    'Transformo indicadores,',
    'processos operacionais',
    'e código em soluções',
    'digitais precisas,',
    'escaláveis e claras.',
  ],
  en: [
    'Computer Engineer',
    'born in Brazil.',
    'I believe data,',
    'systems and web design',
    'can operate as',
    'a single architecture.',
    'Turning indicators,',
    'operational workflows',
    'and code into precise,',
    'scalable and clear',
    'digital solutions.',
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'transicao-escala-6x1',
    title: {
      pt: 'Transição Escala 6x1',
      en: '6x1 Schedule Transition',
    },
    year: '2026',
    category: 'data',
    role: {
      pt: 'Sistemas Corporativos & ERP · Embraps',
      en: 'Enterprise Systems & ERP · Embraps',
    },
    description: {
      pt: 'Projeto ponta a ponta para adequação à mudança da escala 6x1 na Embraps. Envolveu a parametrização completa do sistema desde a base para atender regras de folha de pagamento (RH), movimentações operacionais de escalas e validação integral até a fase final de implantação.',
      en: 'End-to-end systems project for the 6x1 work schedule transition at Embraps. Covered full from-scratch system parameterization to support HR payroll compliance, operational shift movements, and full rollout validation through final delivery.',
    },
    techs: ['ERP', 'HR Payroll', 'Operations', 'Compliance'],
    isInternal: true,
  },
  {
    id: 'sistema-nr1',
    title: {
      pt: 'Sistema da NR-1',
      en: 'NR-1 Well-Being System',
    },
    year: '2026',
    category: 'data',
    role: {
      pt: 'Frontend, Dados & IA',
      en: 'Frontend, Data & AI',
    },
    description: {
      pt: 'Sistema corporativo elaborado para que colaboradores respondam questionários anônimos voltados à NR-1, utilizando a API do Gemini para análise inteligente de indicadores e apoio à tomada de ação em saúde e bem-estar.',
      en: 'Corporate system enabling employees to submit anonymous NR-1 questionnaires, leveraging the Gemini API for intelligent indicator analysis to guide workplace health and well-being actions.',
    },
    techs: ['React', 'Firebase Firestore', 'Gemini API'],
    isInternal: true,
  },
  {
    id: 'mapa-geoespacial',
    title: 'Mapa Geoespacial',
    year: '2025',
    category: 'data',
    role: {
      pt: 'Engenharia & Frontend',
      en: 'Engineering & Frontend',
    },
    description: {
      pt: 'Aplicação geoespacial com monitoramento climático em tempo real, visualização de trânsito e planejamento de rotas de supervisão operacional.',
      en: 'Geospatial application featuring real-time weather monitoring, traffic overlays, and field supervision route tracking.',
    },
    techs: ['React', 'Vite', 'Maps API'],
    liveUrl: 'https://teste-embraps-geo.vercel.app',
    githubUrl: 'https://github.com/KanedaN1/TESTE-EMBRAPS-GEO',
  },
  {
    id: 'dashboard-indicadores',
    title: 'Indicadores Operacionais',
    year: '2025',
    category: 'data',
    role: {
      pt: 'Análise de Dados & BI',
      en: 'Data Analytics & BI',
    },
    description: {
      pt: 'Dashboard executivo para acompanhamento de KPIs estratégicos, performance de equipes e apoio direto à tomada de decisão operacional.',
      en: 'Executive analytics dashboard built to monitor strategic KPIs, operational efficiency, and data-driven management decisions.',
    },
    techs: ['Power BI', 'Excel', 'KPIs'],
    liveUrl: 'https://dashboard-de-indicadores.vercel.app',
    githubUrl: 'https://github.com/KanedaN1/Dashboard-de-indicadores-',
  },
  {
    id: 'sistema-chamados',
    title: 'Sistema de Chamados T.I',
    year: '2024',
    category: 'web',
    role: {
      pt: 'Design & Desenvolvimento',
      en: 'Design & Dev',
    },
    description: {
      pt: 'Plataforma web para abertura, triagem e acompanhamento de chamados internos do setor de Tecnologia da Informação.',
      en: 'Internal IT helpdesk portal designed for streamlined ticket creation, prioritization, and operational tracking.',
    },
    techs: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://sistema-de-chamados-lac.vercel.app',
    githubUrl: 'https://github.com/KanedaN1/Sistema-de-Chamados',
  },
  {
    id: 'controle-treinamentos',
    title: 'Controle de Treinamentos',
    year: '2024',
    category: 'data',
    role: {
      pt: 'Sistemas Operacionais',
      en: 'Operational Tooling',
    },
    description: {
      pt: 'Ferramenta operacional para registro instantâneo de dados técnicos, reciclagem e conformidade de treinamentos de porteiros.',
      en: 'Operational utility for instant recording of technical logs, compliance checklists, and staff training records.',
    },
    techs: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://kanedan1.github.io/embraps-1/',
    githubUrl: 'https://github.com/KanedaN1/embraps-1',
  },
  {
    id: 'templo-ancestral',
    title: 'Templo Ancestral',
    year: '2024',
    category: 'web',
    role: {
      pt: 'Design & Desenvolvimento',
      en: 'Design & Dev',
    },
    description: {
      pt: 'Landing page comercial moderna desenvolvida para a loja Templo Ancestral com foco em identidade visual e conversão.',
      en: 'Modern commercial landing page crafted for Templo Ancestral store with emphasis on visual atmosphere and conversion.',
    },
    techs: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://temploancestralsantos.com.br',
    githubUrl: 'https://github.com/KanedaN1/LANDING-PAGE-TEMPLO-ANCESTRAL',
  },
  {
    id: 'oficina-show-de-brilho',
    title: 'Show de Brilho',
    year: '2024',
    category: 'web',
    role: {
      pt: 'Design & Desenvolvimento',
      en: 'Design & Dev',
    },
    description: {
      pt: 'Landing page institucional e vitrine de serviços automotivos desenvolvida para a oficina Show de Brilho.',
      en: 'Institutional landing page and automotive service showcase built for Show de Brilho workshop.',
    },
    techs: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://landing-page-oficina-show-de-brilho.vercel.app',
    githubUrl: 'https://github.com/KanedaN1/Landing-Page-Oficina-Show-de-Brilho',
  },
];

export const ABOUT_CONTENT = {
  intro: {
    pt: 'Sou Engenheiro de Computação com atuação focada em traduzir dados complexos, sistemas ERP e indicadores estratégicos em software prático e operações mais inteligentes.',
    en: 'I am a Computer Engineer focused on translating complex data, ERP systems, and strategic KPIs into practical software and smarter operations.',
  },
  secondary: {
    pt: 'Na Embraps, atuo atualmente como Analista de T.I Pleno — evoluindo da área operacional para liderar sustentação de sistemas, ERP, automações, indicadores em Power BI e soluções web para o negócio.',
    en: 'At Embraps, I currently work as a Mid-Level IT Analyst — progressing from operations to drive corporate systems, ERP, workflow automations, Power BI analytics, and custom web solutions.',
  },
  experienceLabel: {
    pt: 'Trajetória',
    en: 'Experience',
  },
  educationLabel: {
    pt: 'Formação & Registro',
    en: 'Education & Credentials',
  },
  skillsLabel: {
    pt: 'Stack & Domínios',
    en: 'Stack & Domains',
  },
};

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'postgrad-infosec',
    status: { pt: 'Em andamento', en: 'In Progress' },
    title: {
      pt: 'Pós-Graduação em Segurança da Informação',
      en: 'Postgraduate in Information Security',
    },
    detail: {
      pt: 'Especialização focada em proteção de dados, governança e segurança de sistemas.',
      en: 'Specialization focused on data protection, governance, and systems security.',
    },
  },
  {
    id: 'beng-comp',
    status: { pt: 'Formação', en: 'Degree' },
    title: {
      pt: 'Engenharia da Computação',
      en: 'B.Eng. in Computer Engineering',
    },
    detail: {
      pt: 'Graduação concluída com foco em engenharia de software, sistemas e dados.',
      en: 'Completed engineering degree focused on software systems, computing, and data.',
    },
  },
  {
    id: 'crea-license',
    status: { pt: 'CREA Ativo', en: 'Active License' },
    title: {
      pt: 'Registro Profissional CREA — 5071621729',
      en: 'Licensed Computer Engineer — CREA #5071621729',
    },
    detail: {
      pt: 'Conselho Regional de Engenharia e Agronomia (Engenheiro de Computação).',
      en: 'Official Brazilian Engineering Council professional registration (CREA).',
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'embraps-it-analyst',
    period: { pt: 'Jul 2026 — Atual', en: 'Jul 2026 — Present' },
    role: { pt: 'Analista de T.I Pleno', en: 'Mid-Level IT Analyst' },
    company: 'Embraps',
    highlights: {
      pt: [
        'Administração, sustentação e evolução de sistemas corporativos e ERP',
        'Desenvolvimento de soluções internas, automações e integrações de dados',
        'Gestão de chamados técnicos, infraestrutura e suporte de nível avançado',
        'Apoio estratégico em segurança da informação, indicadores e melhoria contínua de T.I',
      ],
      en: [
        'Administration, support, and evolution of corporate systems and ERP',
        'Development of internal tools, workflow automations, and data integrations',
        'Technical incident management, infrastructure oversight, and advanced support',
        'Strategic support in information security, IT KPIs, and continuous improvement',
      ],
    },
  },
  {
    id: 'embraps-analyst',
    period: { pt: '2024 — 2026', en: '2024 — 2026' },
    role: { pt: 'Analista Operacional', en: 'Operations Analyst' },
    company: 'Embraps',
    highlights: {
      pt: [
        'Arquitetura e gestão de indicadores estratégicos (KPIs)',
        'Desenvolvimento de dashboards em Power BI e automações',
        'Suporte técnico a sistemas ERP e otimização de processos',
        'Liderança operacional e apoio direto à tomada de decisão',
      ],
      en: [
        'Design and governance of strategic operational KPIs',
        'Development of Power BI dashboards and workflow automation',
        'ERP system support and end-to-end process optimization',
        'Team leadership and data-backed executive decision support',
      ],
    },
  },
  {
    id: 'embraps-assistant',
    period: { pt: '2021 — 2024', en: '2021 — 2024' },
    role: { pt: 'Assistente de Operações', en: 'Operations Assistant' },
    company: 'Embraps',
    highlights: {
      pt: [
        'Suporte operacional, administrativo e rotinas de ERP',
        'Estruturação de planilhas avançadas e controle de indicadores',
        'Padronização e melhoria contínua de fluxos internos',
      ],
      en: [
        'Operational, administrative, and ERP routine management',
        'Advanced spreadsheet modeling and performance tracking',
        'Standardization and continuous improvement of internal workflows',
      ],
    },
  },
  {
    id: 'comm-assistant',
    period: { pt: '2020 — 2021', en: '2020 — 2021' },
    role: { pt: 'Assistente de Comunicação', en: 'Communications Assistant' },
    company: 'Campanha Política',
    highlights: {
      pt: [
        'Apoio estratégico em comunicação e organização operacional',
        'Coordenação e mobilização de equipes em campo',
      ],
      en: [
        'Strategic communications support and operational organization',
        'Field team coordination and logistics mobilization',
      ],
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'engineering',
    label: { pt: 'Engenharia Web', en: 'Web Engineering' },
    items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Vite', 'Three.js / GLSL', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend-data',
    label: { pt: 'Dados & Backend', en: 'Data & Backend' },
    items: ['Python', 'Node.js', 'SQL', 'NoSQL', 'Power BI', 'Excel Avançado'],
  },
  {
    id: 'operations',
    label: { pt: 'Operações & IA', en: 'Operations & AI' },
    items: ['Sistemas ERP', 'Análise de Dados', 'Gestão de Indicadores', 'Automação', 'IA Prompting'],
  },
];

export const CONTACT_CONTENT = {
  lead: {
    pt: 'Aberto a projetos internacionais, engenharia web, dashboards e automação.',
    en: 'Open to international projects, web engineering, analytics, and automation.',
  },
  links: [
    {
      label: 'Email',
      display: 'nikolassantiago@hotmail.com',
      href: 'mailto:nikolassantiago@hotmail.com',
    },
    {
      label: 'LinkedIn',
      display: 'linkedin.com/in/nikolas-cardoso-eng',
      href: 'https://linkedin.com/in/nikolas-cardoso-eng',
    },
    {
      label: 'GitHub',
      display: 'github.com/KanedaN1',
      href: 'https://github.com/KanedaN1',
    },
    {
      label: 'WhatsApp',
      display: '+55 (13) 99126-4326',
      href: 'https://wa.me/5513991264326',
    },
  ],
};

export const INFO_CONTENT = {
  colophonTitle: {
    pt: 'Arquitetura deste Portfólio',
    en: 'Portfolio Architecture',
  },
  colophonBody: {
    pt: 'Construído do zero com React 19, TypeScript, Vite, Three.js, shaders GLSL autorais e GSAP. Sem templates prontos — projetado como um sistema editorial monocromático onde dados e geometria respondem em tempo real.',
    en: 'Built from scratch with React 19, TypeScript, Vite, Three.js, custom GLSL shaders, and GSAP. No off-the-shelf templates — engineered as a monochrome editorial system where data and geometry respond in real time.',
  },
  shaderTitle: {
    pt: 'Motor Gráfico (WebGL)',
    en: 'Graphics Engine (WebGL)',
  },
  shaderModes: {
    field: {
      pt: 'Fluxo Vetorial (Partículas)',
      en: 'Vector Flow (Particles)',
    },
    topography: {
      pt: 'Topografia de Dados (Malha)',
      en: 'Data Topography (Mesh)',
    },
  },
  faqs: [
    {
      q: {
        pt: 'Como foi feito o fundo interativo?',
        en: 'How was the interactive background built?',
      },
      a: {
        pt: 'Renderizado em WebGL via Three.js com vertex e fragment shaders escritos em GLSL. O campo geométrico reage ao ponteiro, à rolagem, ao modo claro/escuro e à seção ativa.',
        en: 'Rendered in WebGL via Three.js with custom GLSL vertex and fragment shaders. The geometric field responds to pointer motion, scrolling, theme polarity, and the active section.',
      },
    },
    {
      q: {
        pt: 'Quais tipos de projetos você desenvolve?',
        en: 'What kind of projects do you build?',
      },
      a: {
        pt: 'Aplicações web modernas em React/TypeScript, painéis de indicadores (Power BI e web), sistemas operacionais integrados a dados, mapas geoespaciais e automações.',
        en: 'Modern React/TypeScript web applications, KPI & BI dashboards, data-driven operational systems, geospatial tools, and workflow automation.',
      },
    },
    {
      q: {
        pt: 'Você atende clientes fora do Brasil?',
        en: 'Do you work with international teams?',
      },
      a: {
        pt: 'Sim. Trabalho de forma remota em projetos freelance, consultorias técnicas e oportunidades internacionais em engenharia frontend e análise de dados.',
        en: 'Yes. I collaborate remotely on freelance engagements, technical consulting, and international roles across frontend engineering and data analytics.',
      },
    },
  ] as FaqEntry[],
};

export const UI_STRINGS = {
  filterAll: { pt: 'Todos', en: 'All' },
  filterWeb: { pt: 'Web', en: 'Web' },
  filterData: { pt: 'Dados & Ops', en: 'Data & Ops' },
  visitLive: { pt: 'Abrir Projeto', en: 'Live Preview' },
  sourceCode: { pt: 'Código', en: 'GitHub' },
  internalProject: {
    pt: 'Projeto Corporativo · Sistema Interno',
    en: 'Enterprise Case · Internal System',
  },
  themeLight: { pt: 'Light', en: 'Light' },
  themeDark: { pt: 'Dark', en: 'Dark' },
  fontMono: { pt: 'Mono', en: 'Mono' },
  projectsHint: {
    pt: 'Clique em um projeto para expandir detalhes',
    en: 'Select a project to inspect details',
  },
} as const;
