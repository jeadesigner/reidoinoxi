import { ServiceItem, ProjectItem, Testimonial, GalleryItem, FaqItem } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_architecture_inox_1784685475489.jpg';
export const STAIRCASE_IMAGE = '/src/assets/images/inox_staircase_detail_1784685486832.jpg';
export const POOL_BALCONY_IMAGE = '/src/assets/images/inox_pool_balcony_1784685497498.jpg';
export const ELECTROPOLISHED_IMAGE = '/src/assets/images/inox_electropolished_mirror_1784728371783.jpg';
export const LED_HANDRAIL_IMAGE = '/src/assets/images/inox_led_handrail_1784728385326.jpg';
export const PVD_GOLD_IMAGE = '/src/assets/images/inox_pvd_gold_1784728399093.jpg';

export const COMPANY_INFO = {
  name: 'REI DO INOX',
  tagline: 'Projetos em Aço Inox que Elevam o Padrão da Sua Obra.',
  badge: '★★★★★ Excelência em Aço Inox',
  subtitle: 'Especialistas em guarda-corpos, corrimãos, escadas, estruturas metálicas e soluções sob medida em aço inox para residências, empresas e condomínios.',
  phone: '(31) 99811-6732',
  whatsappNumber: '5531998116732',
  email: 'conradojunior52@gmail.com',
  address: 'Rua Visconde de Saboia - Contagem, MG - CEP 32041-700',
  workingHours: 'Segunda a Sexta: 08:00 às 18:00 | Sábado: 08:00 às 13:00',
  stats: [
    { value: '18+', label: 'Anos no mercado' },
    { value: '2.400+', label: 'Projetos executados' },
    { value: '100%', label: 'Normas ABNT & ISO' },
    { value: '15 Anos', label: 'Garantia Estrutural' }
  ]
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'guarda-corpo',
    title: 'Guarda-Corpos de Alto Padrão',
    category: 'Sistemas de Proteção & Design',
    description: 'Guarda-corpos em aço inox 316L combinados com vidro temperado e laminado. Máxima transparência e segurança estrutural testada conforme ABNT NBR 14718.',
    iconName: 'ShieldCheck',
    features: [
      'Vidro duplo laminado temperado até 20mm',
      'Pinças, torres e perfis em inox 316 escovado',
      'Cálculo estrutural para alta carga de impacto',
      'Uso interno, externo e em áreas praianas'
    ],
    image: HERO_IMAGE,
    specifications: 'Aço Inox AISI 316/304, Vidro Extra Clear de 12 a 20mm, Fixação Química Hilti.'
  },
  {
    id: 'escadas-monumentais',
    title: 'Escadas & Estruturas Monumentais',
    category: 'Arquitetura de Luxo',
    description: 'Escadas helicoidais, flutuantes e viga central em aço inox. Design autoral sob medida que transforma ambientes internos e recepções corporativas.',
    iconName: 'TrendingUp',
    features: [
      'Estruturas autoportantes de precisão milimétrica',
      'Degraus em madeira nobre, vidro estrutural ou inox',
      'Acabamento acetinado ou espelhado eletropolido',
      'Iluminação LED embutida no corrimão'
    ],
    image: STAIRCASE_IMAGE,
    specifications: 'Estrutural Tubular/Pequeno perfil inox 316, Pintura PVD opcional, Carga 500kg/m².'
  },
  {
    id: 'corrimaos-ergonomicos',
    title: 'Corrimãos Técnicos & Ergonômicos',
    category: 'Acessibilidade & Elegância',
    description: 'Corrimãos contínuos para rampas, escadas e corredores. Conformidade rigorosa com a NBR 9050, mantendo refinamento estético sem dobras visíveis.',
    iconName: 'Layers',
    features: [
      'Tubo contínuo sem emendas sob solda TIG com purga',
      'Suportes maciços usinados em CNC',
      'Diâmetros anatômicos padronizados',
      'Superfície antibacteriana por polimento cirúrgico'
    ],
    image: POOL_BALCONY_IMAGE,
    specifications: 'Aço Inox AISI 304/316, Diâmetros 38mm a 50.8mm, Polimento Sanitário.'
  },
  {
    id: 'estruturas-fachadas',
    title: 'Fachadas, Brises & Portões',
    category: 'Engenharia de Fachadas',
    description: 'Revestimentos de fachada, brises insolares e portões monumentais em aço inox e ACM. Alta resistência contra intempéries e maresia.',
    iconName: 'Building2',
    features: [
      'Resistência superior à corrosão em áreas litorâneas',
      'Projetos 3D em BIM e detalhamento executivo',
      'Corte a laser de altíssima precisão',
      'Sistemas automatizados para grandes vãos'
    ],
    image: HERO_IMAGE,
    specifications: 'Inox AISI 316L, Chapa Corte Laser Fiber, Sistema de Subestrutura Oculta.'
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'p1',
    title: 'Residência Alphaville Horizon',
    category: 'Residencial',
    subtitle: 'Guarda-corpo panorâmico e escada helicoidal com iluminação embutida',
    location: 'Alphaville, Barueri - SP',
    architect: 'Studio Jacobsen Arquitetura',
    image: HERO_IMAGE,
    year: '2025',
    materials: ['Aço Inox 316 Escovado', 'Vidro Extra Clear 16mm', 'LED 3000K'],
    description: 'Instalação de 140 metros lineares de guarda-corpo em balanço com torres em aço inox 316L usinadas sob medida e escada monumental de acesso à área gourmet.',
    featured: true
  },
  {
    id: 'p2',
    title: 'Complexo Corporativo Faria Lima',
    category: 'Corporativo',
    subtitle: 'Fachada ventilated e corrimãos contínuos de acessibilidade',
    location: 'Av. Faria Lima, São Paulo - SP',
    architect: 'Aflalo & Gasperini Arquitetos',
    image: STAIRCASE_IMAGE,
    year: '2024',
    materials: ['Aço Inox 304 Polido Espelhado', 'ACM High Gloss', 'Vidro Laminado'],
    description: 'Atendimento às normas NBR 9050 com acabamento espelhado cirúrgico em 8 andares corporativos, garantindo durabilidade e estética atemporal.',
    featured: true
  },
  {
    id: 'p3',
    title: 'Mansão Beira-Mar Ilhabela',
    category: 'Condomínios',
    subtitle: 'Corrimão e guarda-corpo de deck náutico resistente a maresia extrema',
    location: 'Ilhabela - SP',
    architect: 'Bernardes Arquitetura',
    image: POOL_BALCONY_IMAGE,
    year: '2025',
    materials: ['Aço Inox 316L Eletropolido', 'Vidro Duplo Laminado 20mm'],
    description: 'Aço marinho 316L submetido a processo de eletropolimento especial contra a maresia do litoral norte paulista, sem alterações mesmo após 3 anos de exposição contínua.',
    featured: true
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Arq. Roberto M. Silveira',
    role: 'Diretor de Projetos',
    companyOrProject: 'RMS Arquitetura e Engenharia',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    text: 'A REI DO INOX entregou com extrema pontualidade e uma precisão milimétrica que impressionou nossa equipe técnica. Os acabamentos das soldas e o polimento no inox 316 são incomparáveis.'
  },
  {
    id: 't2',
    name: 'Eng. Juliana K. Paes',
    role: 'Gerente de Obras',
    companyOrProject: 'Construtora Alto Padrão SP',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    text: 'Trabalhar com a REI DO INOX garante tranquilidade total. O laudo de carga ABNT dos guarda-corpos e o suporte em BIM facilitaram muito a aprovação com a gerenciadora do condomínio.'
  },
  {
    id: 't3',
    name: 'Carlos & Patrícia Andrade',
    role: 'Proprietários',
    companyOrProject: 'Residência Quinta da Baroneza',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    text: 'A escada e o guarda-corpo de vidro com inox se tornaram a grande obra de arte da nossa casa. Todo convidado elogia a sofisticação e os detalhes impecáveis.'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Acabamento Escovado Acetinado Premium',
    category: 'Acabamentos',
    tag: 'Macro Textura 320 Grit',
    image: HERO_IMAGE,
    inoxType: 'Aço Inox AISI 316L',
    zoomDetail: 'Grão longitudinal uniforme de alta consistência óptica que elimina marcas de manuseio e impressões digitais.',
    description: 'Processo exclusivo de escovamento mecanizado a seco com abrasivos alemães de grão 320, ideal para guarda-corpos contemporâneos de residências de alto padrão.'
  },
  {
    id: 'g2',
    title: 'Solda TIG com Purga de Argônio & Junção Invisível',
    category: 'Soldas & Encaixes',
    tag: 'Fusão sem Oxidação',
    image: STAIRCASE_IMAGE,
    inoxType: 'Aço Inox AISI 304 / 316',
    zoomDetail: 'União estrutural com fusão total e lixamento ortogonal continuo, garantindo aparência monobloco sem cantos vivos.',
    description: 'Nossas curvas e cantos são soldados via TIG com proteção interna por gás argônio de alta pureza. O resultado é uma peça contínua sem acúmulo de sujeira ou fragilidade térmica.'
  },
  {
    id: 'g3',
    title: 'Pinça & Torres de Inox 316 para Vidro Laminado',
    category: 'Vidro & Pinças',
    tag: 'Usinagem CNC de Alta Precisão',
    image: POOL_BALCONY_IMAGE,
    inoxType: 'Inox AISI 316L Usinado',
    zoomDetail: 'Pinças maciças com buchas de elastômero vulcanizado antiatrito e parafusos de inox de alta resistência à tração.',
    description: 'Acessórios estruturais usinados a partir de blocos sólidos de inox 316L. Garantem fixação milimétrica de painéis de vidro de até 20mm mesmo sob ventos fortes em varandas praianas.'
  },
  {
    id: 'g4',
    title: 'Polimento Espelhado Eletroquímico Cirúrgico',
    category: 'Acabamentos',
    tag: 'Reflexo Espelhado 100%',
    image: ELECTROPOLISHED_IMAGE,
    inoxType: 'Aço Inox AISI 316L Eletropolido',
    zoomDetail: 'Superfície ultralisa sem porosidades, com refletividade equivalente a espelho óptico.',
    description: 'O eletropolimento remove micro-imperfeições superficiais e enriquece a camada passiva de cromo, tornando o aço virtualmente imune à maresia agressiva e produtos químicos.'
  },
  {
    id: 'g5',
    title: 'Corrimão Anatômico NBR 9050 com LED Embutido',
    category: 'Iluminação & Perfis',
    tag: 'Automação & Acessibilidade',
    image: LED_HANDRAIL_IMAGE,
    inoxType: 'Aço Inox AISI 304 Tubo Ø38mm',
    zoomDetail: 'Friso inferior rasgado a laser para alojar fita LED IP67 impermeável com difusor leitoso anticálculo.',
    description: 'Corrimão que une ergonomia exigida pelas normas de acessibilidade com iluminação indireta sutil embutida na própria tubulação de inox.'
  },
  {
    id: 'g6',
    title: 'Estrutura de Brise em Inox PVD Gold Titanium',
    category: 'Iluminação & Perfis',
    tag: 'Revestimento PVD de Luxo',
    image: PVD_GOLD_IMAGE,
    inoxType: 'Aço Inox 316 PVD Titanium',
    zoomDetail: 'Deposição física de vapor de titânio (PVD) que confere tonalidade dourada permanente sem descascar.',
    description: 'Tecnologia de revestimento de alta dureza usada na alta relojoaria, aplicada em perfis e elementos de fachadas monumentais.'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq1',
    category: 'Materiais & Normas',
    question: 'Qual a diferença entre o Aço Inox AISI 304 e o AISI 316L?',
    answer: 'O Aço Inox AISI 304 é a liga nobre mais utilizada em ambientes internos e urbanos padrão, oferecendo excelente durabilidade e beleza. Já o AISI 316L possui a adição de Molibdênio em sua composição, o que aumenta drasticamente a resistência contra corrosão por picotamento, maresia litorânea extrema e cloro de piscinas. Na REI DO INOX indicamos o material exato para a zona climática da sua obra.'
  },
  {
    id: 'faq2',
    category: 'Materiais & Normas',
    question: 'Os guarda-corpos e escadas possuem Laudo de Carga e ART?',
    answer: 'Sim, 100% dos nossos projetos de guarda-corpo, corrimão e estruturas metálicas são calculados em estrita conformidade com a ABNT NBR 14718 (Guarda-corpos para edificações) e NBR 9050 (Acessibilidade). Fornecemos a ART (Anotação de Responsabilidade Técnica) assinada por engenheiro civil/mecânico responsável e laudo de ensaio de impacto.'
  },
  {
    id: 'faq3',
    category: 'Orçamento & Prazos',
    question: 'Como solicito uma estimativa de preço para meu projeto?',
    answer: 'Você pode utilizar nosso calculador rápido pelo botão "Orçamento WhatsApp" ou enviar a planta do seu projeto arquitetônico diretamente pelo nosso canal oficial no WhatsApp. Nossa equipe técnica responde em média em até 15 minutos com um pré-orçamento detalhado por metro linear ou projeto fechado.'
  },
  {
    id: 'faq4',
    category: 'Instalação & Garantia',
    question: 'Vocês realizam a medição técnica e instalação na obra?',
    answer: 'Sim! Possuímos equipe própria de engenharia para medição a laser 3D no local, garantindo que o projeto saia da fábrica com encaixe perfeito. Nossa equipe especializada realiza o transporte e a instalação com ferramentas especiais de proteção para não danificar pisos ou acabamentos finos da obra.'
  },
  {
    id: 'faq5',
    category: 'Instalação & Garantia',
    question: 'Qual a garantia oferecida nas peças de Aço Inox?',
    answer: 'Oferecemos 15 anos de garantia estrutural para nossos produtos fabricados em Aço Inox AISI 304 e AISI 316L, cobrindo eventuais falhas de solda, fixação ou oxidação do material quando mantidos de acordo com nosso manual de manutenção.'
  },
  {
    id: 'faq6',
    category: 'Orçamento & Prazos',
    question: 'Qual o prazo médio entre a aprovação do projeto e a instalação final?',
    answer: 'O prazo médio para projetos residenciais fica entre 15 e 25 dias úteis após a medição fina na obra. Para grandes complexos corporativos ou fachadas de grande porte, o cronograma é alinhado com a engenharia da construtora.'
  }
];

