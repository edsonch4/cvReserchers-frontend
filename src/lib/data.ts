export type Researcher = {
  id: string;
  slug: string;
  name: string;
  title: string;
  institution: string;
  area: string;
  areas: string[];
  avatar: string;
  bio: string;
  publications: number;
  citations: number;
  hIndex: number;
  orcid?: string;
  scopus?: string;
  scholar?: string;
  email: string;
  country: string;
  featured: boolean;
};

export type Publication = {
  id: string;
  title: string;
  abstract: string;
  authors: string[];
  journal: string;
  journalSlug: string;
  year: string;
  doi?: string;
  pdfUrl?: string;
  area: string;
  keywords: string[];
  citations: number;
  type: "article" | "thesis" | "conference" | "book";
};

export type Journal = {
  id: string;
  slug: string;
  name: string;
  issn: string;
  eissn?: string;
  publisher: string;
  area: string;
  description: string;
  frequency: string;
  impact: number;
  articles: number;
  openAccess: boolean;
  coverColor: string;
};

export type Area = {
  id: string;
  slug: string;
  name: string;
  icon: string;
  description: string;
  researchers: number;
  publications: number;
  color: string;
};

export type Institution = {
  id: string;
  slug: string;
  name: string;
  acronym: string;
  type: "university" | "research_center" | "hospital" | "government";
  city: string;
  island: string;
  researchers: number;
  publications: number;
  founded: string;
  website?: string;
  description: string;
};

export const researchers: Researcher[] = [
  {
    id: "1",
    slug: "ana-lima",
    name: "Dra. Ana Paula Lima",
    title: "Professora Associada",
    institution: "Universidade de Cabo Verde",
    area: "Ciências da Saúde",
    areas: ["Saúde Pública", "Epidemiologia", "Doenças Tropicais"],
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=ana-lima&backgroundColor=b6e3f4",
    bio: "Especialista em saúde pública e epidemiologia, com mais de 15 anos de experiência em investigação sobre doenças tropicais em Cabo Verde e na região da CEDEAO. Coordena o Laboratório de Epidemiologia da UniCV.",
    publications: 47,
    citations: 892,
    hIndex: 14,
    orcid: "0000-0001-2345-6789",
    scopus: "56789012",
    scholar: "abc123xyz",
    email: "ana.lima@unicv.edu.cv",
    country: "Cabo Verde",
    featured: true,
  },
  {
    id: "2",
    slug: "carlos-silva",
    name: "Prof. Carlos Silva",
    title: "Professor Catedrático",
    institution: "Universidade de Cabo Verde",
    area: "Engenharia",
    areas: ["Energias Renováveis", "Engenharia Elétrica", "Sustentabilidade"],
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=carlos-silva&backgroundColor=c0aede",
    bio: "Pioneiro na investigação de energias renováveis em arquipélagos insulares. Lidera projetos de eletrificação sustentável em ilhas remotas de Cabo Verde, com financiamento da União Europeia e do Banco Mundial.",
    publications: 63,
    citations: 1247,
    hIndex: 18,
    orcid: "0000-0002-3456-7890",
    scopus: "67890123",
    scholar: "def456uvw",
    email: "carlos.silva@unicv.edu.cv",
    country: "Cabo Verde",
    featured: true,
  },
  {
    id: "3",
    slug: "mariana-fonseca",
    name: "Dra. Mariana Fonseca",
    title: "Investigadora Sénior",
    institution: "Instituto Nacional de Investigação e Desenvolvimento Agrário",
    area: "Ciências Agrárias",
    areas: ["Agroecologia", "Segurança Alimentar", "Biodiversidade"],
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=mariana-fonseca&backgroundColor=d1d4f9",
    bio: "Investigadora dedicada ao desenvolvimento de práticas agrícolas sustentáveis adaptadas ao clima árido de Cabo Verde. Colabora com a FAO e o CGIAR em projetos de segurança alimentar.",
    publications: 38,
    citations: 654,
    hIndex: 11,
    orcid: "0000-0003-4567-8901",
    email: "m.fonseca@inida.cv",
    country: "Cabo Verde",
    featured: true,
  },
  {
    id: "4",
    slug: "jose-mendes",
    name: "Dr. José Mendes",
    title: "Professor Auxiliar",
    institution: "Universidade de Cabo Verde",
    area: "Ciências Sociais",
    areas: ["Sociologia", "Migrações", "Desenvolvimento"],
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=jose-mendes&backgroundColor=ffd5dc",
    bio: "Investigador das dinâmicas migratórias do arquipélago cabo-verdiano e o seu impacto no desenvolvimento social e económico. Doutorado pela Universidade de Coimbra.",
    publications: 29,
    citations: 412,
    hIndex: 9,
    orcid: "0000-0004-5678-9012",
    email: "j.mendes@unicv.edu.cv",
    country: "Cabo Verde",
    featured: false,
  },
  {
    id: "5",
    slug: "fatima-rocha",
    name: "Dra. Fátima Rocha",
    title: "Professora Associada",
    institution: "Uni-Mindelo",
    area: "Ciências do Mar",
    areas: ["Oceanografia", "Biologia Marinha", "Pesca Sustentável"],
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=fatima-rocha&backgroundColor=b6e3f4",
    bio: "Especialista em biodiversidade marinha do Atlântico Médio, com foco nas correntes de upwelling ao largo de Cabo Verde e o seu impacto nas pescas artesanais.",
    publications: 51,
    citations: 983,
    hIndex: 16,
    orcid: "0000-0005-6789-0123",
    email: "f.rocha@unimindelo.edu.cv",
    country: "Cabo Verde",
    featured: true,
  },
  {
    id: "6",
    slug: "antonio-varela",
    name: "Prof. António Varela",
    title: "Professor Associado",
    institution: "Universidade de Cabo Verde",
    area: "Tecnologia de Informação",
    areas: ["Inteligência Artificial", "Cibersegurança", "E-Governo"],
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=antonio-varela&backgroundColor=c0aede",
    bio: "Pioneiro em investigação de IA aplicada a contextos de países em desenvolvimento. Coordena o Centro de Competências Digitais da UniCV e assessora o governo de Cabo Verde em estratégia digital.",
    publications: 42,
    citations: 756,
    hIndex: 13,
    orcid: "0000-0006-7890-1234",
    email: "a.varela@unicv.edu.cv",
    country: "Cabo Verde",
    featured: false,
  },
];

export const publications: Publication[] = [
  {
    id: "pub-1",
    title: "Prevalência da Malária em Cabo Verde: Estudo Epidemiológico 2018-2023",
    abstract:
      "Este estudo analisa a prevalência e distribuição geográfica da malária em Cabo Verde durante o período 2018-2023, com especial enfoque nas ilhas de maior risco. Os resultados demonstram uma redução significativa de 78% nos casos confirmados, atribuível às intervenções de saúde pública implementadas.",
    authors: ["Ana Paula Lima", "João Correia", "Maria Santos"],
    journal: "Revista Cabo-verdiana de Saúde Pública",
    journalSlug: "rcsp",
    year: "2023",
    doi: "10.1234/rcsp.2023.001",
    area: "Ciências da Saúde",
    keywords: ["malária", "epidemiologia", "Cabo Verde", "saúde pública"],
    citations: 23,
    type: "article",
  },
  {
    id: "pub-2",
    title: "Integração de Energias Renováveis em Sistemas Insulares: O Caso de Santiago",
    abstract:
      "Análise técnica e económica da integração de energia solar e eólica na rede elétrica da ilha de Santiago, Cabo Verde. O estudo propõe uma arquitetura híbrida que permite atingir 80% de penetração de renováveis mantendo a estabilidade da rede.",
    authors: ["Carlos Silva", "Pedro Tavares", "Inês Monteiro"],
    journal: "Energias Renováveis em Ilhas",
    journalSlug: "eri",
    year: "2023",
    doi: "10.5678/eri.2023.042",
    area: "Engenharia",
    keywords: ["energias renováveis", "sistemas insulares", "solar", "eólica"],
    citations: 41,
    type: "article",
  },
  {
    id: "pub-3",
    title: "Adaptação Agrícola ao Déficit Hídrico em Zonas Áridas: Técnicas Tradicionais e Modernas",
    abstract:
      "Investigação comparativa entre técnicas tradicionais cabo-verdianas de gestão da água e abordagens modernas de irrigação. O estudo demonstra como a combinação de saberes tradicionais com tecnologia de precisão pode aumentar a produtividade em 45% com menos 30% de consumo de água.",
    authors: ["Mariana Fonseca", "António Gomes", "Cecília Delgado"],
    journal: "Agronomia Tropical",
    journalSlug: "agro-tropical",
    year: "2022",
    doi: "10.9012/at.2022.078",
    area: "Ciências Agrárias",
    keywords: ["irrigação", "zonas áridas", "agricultura tradicional", "Sahel"],
    citations: 34,
    type: "article",
  },
  {
    id: "pub-4",
    title: "Diáspora Cabo-verdiana: Remessas, Capital Social e Desenvolvimento Local",
    abstract:
      "Estudo longitudinal sobre o impacto das remessas da diáspora cabo-verdiana no desenvolvimento local nas ilhas de origem. Os dados revelam que 38% do PIB cabo-verdiano é sustentado por remessas, com efeitos multiplicadores significativos nas comunidades rurais.",
    authors: ["José Mendes", "Luísa Borges"],
    journal: "Revista Africana de Desenvolvimento",
    journalSlug: "rad",
    year: "2022",
    doi: "10.3456/rad.2022.015",
    area: "Ciências Sociais",
    keywords: ["diáspora", "remessas", "desenvolvimento", "Cabo Verde"],
    citations: 18,
    type: "article",
  },
  {
    id: "pub-5",
    title: "Biodiversidade Marinha no Arquipélago de Cabo Verde: Inventário e Ameaças",
    abstract:
      "Inventário abrangente da biodiversidade marinha do arquipélago cabo-verdiano, identificando 847 espécies documentadas e 23 endémicas. O estudo mapeia as principais ameaças, incluindo a pesca excessiva e as alterações climáticas, propondo medidas de conservação urgentes.",
    authors: ["Fátima Rocha", "Miguel Lopes", "Sandra Andrade", "Pierre Dupont"],
    journal: "Ocean & Coastal Management",
    journalSlug: "ocm",
    year: "2023",
    doi: "10.7890/ocm.2023.089",
    area: "Ciências do Mar",
    keywords: ["biodiversidade marinha", "espécies endémicas", "conservação", "Atlântico"],
    citations: 67,
    type: "article",
  },
  {
    id: "pub-6",
    title: "Modelos de IA para Deteção de Ciberataques em Redes de Governação Digital",
    abstract:
      "Desenvolvimento e validação de modelos de machine learning para deteção precoce de intrusões em infraestruturas de e-governo. Os modelos propostos atingem 96.4% de precisão com menos de 0.3% de falsos positivos, superiores ao estado da arte.",
    authors: ["António Varela", "Beatriz Leitão", "Rui Ferreira"],
    journal: "Journal of Information Security",
    journalSlug: "jis",
    year: "2023",
    doi: "10.2345/jis.2023.201",
    area: "Tecnologia de Informação",
    keywords: ["inteligência artificial", "cibersegurança", "e-governo", "machine learning"],
    citations: 29,
    type: "article",
  },
];

export const journals: Journal[] = [
  {
    id: "j-1",
    slug: "rcsp",
    name: "Revista Cabo-verdiana de Saúde Pública",
    issn: "2184-0012",
    eissn: "2184-0020",
    publisher: "Ministério da Saúde de Cabo Verde",
    area: "Ciências da Saúde",
    description:
      "Publicação científica de referência na área da saúde pública em Cabo Verde e na África Ocidental, com revisão por pares e acesso aberto.",
    frequency: "Semestral",
    impact: 1.24,
    articles: 148,
    openAccess: true,
    coverColor: "#0d9488",
  },
  {
    id: "j-2",
    slug: "eri",
    name: "Energias Renováveis em Ilhas",
    issn: "2345-6789",
    publisher: "Associação Lusófona de Energia",
    area: "Engenharia",
    description:
      "Revista especializada em sistemas de energia renovável para contextos insulares e costeiros, abrangendo aspetos técnicos, económicos e ambientais.",
    frequency: "Trimestral",
    impact: 2.18,
    articles: 234,
    openAccess: false,
    coverColor: "#2a5ba8",
  },
  {
    id: "j-3",
    slug: "agro-tropical",
    name: "Agronomia Tropical",
    issn: "0100-2045",
    eissn: "1983-4063",
    publisher: "EMBRAPA / INIDA",
    area: "Ciências Agrárias",
    description:
      "Publicação internacional voltada para a agronomia e desenvolvimento rural em regiões tropicais e subtropicais, com especial foco em África e América Latina.",
    frequency: "Trimestral",
    impact: 1.67,
    articles: 312,
    openAccess: true,
    coverColor: "#16a34a",
  },
  {
    id: "j-4",
    slug: "rad",
    name: "Revista Africana de Desenvolvimento",
    issn: "1234-5678",
    publisher: "Banco Africano de Desenvolvimento",
    area: "Ciências Sociais",
    description:
      "Revista de ciências sociais e económicas focada no desenvolvimento sustentável do continente africano, com destaque para a África Ocidental e os PALOP.",
    frequency: "Semestral",
    impact: 0.98,
    articles: 189,
    openAccess: true,
    coverColor: "#7c3aed",
  },
  {
    id: "j-5",
    slug: "ocm",
    name: "Ocean & Coastal Management",
    issn: "0964-5691",
    publisher: "Elsevier",
    area: "Ciências do Mar",
    description:
      "Revista internacional de alto impacto dedicada à gestão integrada dos oceanos e zonas costeiras, abrangendo aspetos científicos, técnicos e de política ambiental.",
    frequency: "Mensal",
    impact: 4.61,
    articles: 1847,
    openAccess: false,
    coverColor: "#0369a1",
  },
  {
    id: "j-6",
    slug: "jis",
    name: "Journal of Information Security",
    issn: "2153-1234",
    publisher: "Scientific Research Publishing",
    area: "Tecnologia de Informação",
    description:
      "Publicação trimestral sobre segurança da informação, cibersegurança e proteção de dados, com revisão por pares e acesso aberto.",
    frequency: "Trimestral",
    impact: 1.52,
    articles: 421,
    openAccess: true,
    coverColor: "#dc2626",
  },
];

export const areas: Area[] = [
  {
    id: "a-1",
    slug: "ciencias-saude",
    name: "Ciências da Saúde",
    icon: "🏥",
    description: "Medicina, Saúde Pública, Farmácia, Enfermagem e áreas clínicas afins.",
    researchers: 67,
    publications: 423,
    color: "#0d9488",
  },
  {
    id: "a-2",
    slug: "engenharia",
    name: "Engenharia e Tecnologia",
    icon: "⚙️",
    description: "Engenharia Civil, Elétrica, Mecânica, Energias Renováveis e áreas afins.",
    researchers: 84,
    publications: 612,
    color: "#2a5ba8",
  },
  {
    id: "a-3",
    slug: "ciencias-mar",
    name: "Ciências do Mar",
    icon: "🌊",
    description: "Oceanografia, Biologia Marinha, Aquacultura e Gestão Costeira.",
    researchers: 43,
    publications: 287,
    color: "#0369a1",
  },
  {
    id: "a-4",
    slug: "ciencias-sociais",
    name: "Ciências Sociais e Humanas",
    icon: "🎓",
    description: "Sociologia, Economia, Direito, Educação, História e Antropologia.",
    researchers: 91,
    publications: 534,
    color: "#7c3aed",
  },
  {
    id: "a-5",
    slug: "ciencias-agrarias",
    name: "Ciências Agrárias",
    icon: "🌱",
    description: "Agronomia, Zootecnia, Agroecologia, Segurança Alimentar e Florestal.",
    researchers: 38,
    publications: 198,
    color: "#16a34a",
  },
  {
    id: "a-6",
    slug: "tecnologia-informacao",
    name: "Tecnologia de Informação",
    icon: "💻",
    description: "Ciência da Computação, IA, Cibersegurança, Sistemas de Informação.",
    researchers: 56,
    publications: 341,
    color: "#dc2626",
  },
  {
    id: "a-7",
    slug: "ciencias-exatas",
    name: "Ciências Exatas e Naturais",
    icon: "🔬",
    description: "Física, Química, Matemática, Biologia, Geologia e Ciências Atmosféricas.",
    researchers: 49,
    publications: 276,
    color: "#d97706",
  },
  {
    id: "a-8",
    slug: "artes-humanidades",
    name: "Artes e Humanidades",
    icon: "🎨",
    description: "Literatura, Linguística, Filosofia, Belas-Artes, Música e Património Cultural.",
    researchers: 32,
    publications: 164,
    color: "#be185d",
  },
];

export const institutions: Institution[] = [
  {
    id: "i-1",
    slug: "unicv",
    name: "Universidade de Cabo Verde",
    acronym: "UniCV",
    type: "university",
    city: "Praia",
    island: "Santiago",
    researchers: 312,
    publications: 1847,
    founded: "2006",
    website: "https://www.unicv.edu.cv",
    description:
      "Principal universidade pública de Cabo Verde, com campus em várias ilhas. Oferece formação em todas as áreas do conhecimento e lidera a produção científica nacional.",
  },
  {
    id: "i-2",
    slug: "uni-mindelo",
    name: "Universidade do Mindelo",
    acronym: "Uni-Mindelo",
    type: "university",
    city: "Mindelo",
    island: "São Vicente",
    researchers: 124,
    publications: 623,
    founded: "2009",
    website: "https://www.unimindelo.edu.cv",
    description:
      "Universidade privada sediada no Mindelo, referência em turismo, artes e ciências do mar. Parceira de universidades europeias e americanas em projetos de investigação.",
  },
  {
    id: "i-3",
    slug: "inida",
    name: "Instituto Nacional de Investigação e Desenvolvimento Agrário",
    acronym: "INIDA",
    type: "research_center",
    city: "São Jorge dos Órgãos",
    island: "Santiago",
    researchers: 67,
    publications: 389,
    founded: "1979",
    website: "https://www.inida.cv",
    description:
      "Centro de investigação agrária nacional, focado no desenvolvimento de tecnologias adaptadas às condições agro-climáticas de Cabo Verde.",
  },
  {
    id: "i-4",
    slug: "indp",
    name: "Instituto Nacional de Desenvolvimento das Pescas",
    acronym: "INDP",
    type: "research_center",
    city: "Mindelo",
    island: "São Vicente",
    researchers: 45,
    publications: 267,
    founded: "1982",
    description:
      "Centro de investigação dedicado ao estudo e gestão sustentável dos recursos pesqueiros das águas territoriais de Cabo Verde.",
  },
  {
    id: "i-5",
    slug: "igcv",
    name: "Instituto Geofísico e Meteorológico de Cabo Verde",
    acronym: "IGCV",
    type: "research_center",
    city: "São Filipe",
    island: "Fogo",
    researchers: 28,
    publications: 156,
    founded: "1995",
    description:
      "Instituição científica responsável pela monitorização sísmica, vulcanológica e meteorológica do arquipélago, incluindo o acompanhamento do vulcão do Fogo.",
  },
];

export const stats = {
  researchers: 460,
  publications: 2395,
  institutions: 23,
  journals: 48,
  areas: 8,
  countries: 32,
};
