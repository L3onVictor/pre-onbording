import { JourneyStep, LibraryItem, FAQItem, ScheduleDay, AIQuestion, UserRole } from './types';

export const COLLABORATOR_JOURNEY: JourneyStep[] = [
  {
    id: 'c1',
    title: 'Pré-Ambientação',
    subtitle: 'PRÉ',
    description: 'Dê os seus primeiros passos e conheça a nossa estrutura básica.',
    iconType: 'video',
    colorTheme: {
      bg: 'bg-slate-50 dark:bg-slate-800/40',
      border: 'border-slate-200 dark:border-slate-700',
      text: 'text-slate-700 dark:text-slate-300',
      badgeBg: 'bg-slate-200 dark:bg-slate-700',
      badgeText: 'text-slate-800 dark:text-slate-200'
    },
    whatToDo: [
      'Acessar o portal',
      'Assistir ao vídeo de boas-vindas',
      'Explorar conteúdos'
    ],
    whatIsExpected: 'Visão inicial do negócio',
    content: 'Seja muito bem-vindo(a) à Brasil TecPar! Este espaço foi criado especialmente para você se familiarizar com nossa cultura e estrutura antes mesmo do seu primeiro dia oficial. Aproveite para assistir ao nosso vídeo institucional e ler sobre nossa história.',
    linkLabel: 'Assistir Vídeo de Boas-Vindas'
  },
  {
    id: 'c2',
    title: 'Conexão e Acolhimento',
    subtitle: 'DIA 1',
    description: 'Seu primeiro dia oficial na empresa. Foco em integração humana.',
    iconType: 'meeting',
    colorTheme: {
      bg: 'bg-sky-50/60 dark:bg-sky-950/20',
      border: 'border-sky-100 dark:border-sky-900/50',
      text: 'text-sky-700 dark:text-sky-300',
      badgeBg: 'bg-sky-100 dark:bg-sky-900',
      badgeText: 'text-sky-800 dark:text-sky-200'
    },
    whatToDo: [
      'Agenda de boas-vindas',
      'Conhecer o time',
      'Alinhamento com gestor',
      'Início da trilha Tec.ON'
    ],
    whatIsExpected: 'Entender papel e primeira semana',
    content: 'No seu primeiro dia, o foco total é em pessoas. Você participará de uma integração calorosa com o time de Talentos, conhecerá seus colegas de trabalho e terá uma conversa aberta com seu gestor para alinhar as expectativas da semana.',
    linkLabel: 'Acessar Tec.ON (Disponível no Dia 1)'
  },
  {
    id: 'c3',
    title: 'Cultura e Integração',
    subtitle: 'DIA 2',
    description: 'Aprofunde-se nos nossos valores e no jeito de ser Brasil TecPar.',
    iconType: 'document',
    colorTheme: {
      bg: 'bg-pink-50/60 dark:bg-pink-950/20',
      border: 'border-pink-100 dark:border-pink-900/50',
      text: 'text-pink-700 dark:text-pink-300',
      badgeBg: 'bg-pink-100 dark:bg-pink-900',
      badgeText: 'text-pink-800 dark:text-pink-200'
    },
    whatToDo: [
      'Conhecer o time',
      'Avançar trilha',
      'Interações com equipe'
    ],
    whatIsExpected: 'Entender funcionamento do time',
    content: 'Nossa cultura é o que nos une. Hoje você vai entender como nossos valores se traduzem no dia a dia de trabalho. Continue sua trilha no Tec.ON e aproveite para conversar com seus colegas sobre a rotina deles.',
    linkLabel: 'Ver Manual de Cultura (PDF)',
    documentSummary: {
      title: 'Manual de Cultura Brasil TecPar',
      overview: 'Este guia apresenta os pilares fundamentais que sustentam o nosso jeito de ser e de trabalhar na Brasil TecPar.',
      highlights: [
        { title: 'Nossos Valores', description: 'Foco no cliente, simplicidade, agilidade e transparência em todas as relações.' },
        { title: 'Ambiente Colaborativo', description: 'Como estimulamos a troca de ideias e o respeito mútuo entre todas as equipes.' },
        { title: 'Inovação Contínua', description: 'O papel de cada colaborador na busca por soluções tecnológicas eficientes.' }
      ],
      pagesCount: 12,
      readTime: '5 min'
    }
  },
  {
    id: 'c4',
    title: 'Responsabilidade e Rotina',
    subtitle: 'DIA 3',
    description: 'Entenda suas ferramentas de trabalho e as atividades diárias.',
    iconType: 'clipboard',
    colorTheme: {
      bg: 'bg-amber-50/60 dark:bg-amber-950/20',
      border: 'border-amber-100 dark:border-amber-900/50',
      text: 'text-amber-700 dark:text-amber-300',
      badgeBg: 'bg-amber-100 dark:bg-amber-900',
      badgeText: 'text-amber-800 dark:text-amber-200'
    },
    whatToDo: [
      'Entender atividades',
      'Conhecer ferramentas',
      'Acompanhar rotina'
    ],
    whatIsExpected: 'Clareza do que fazer',
    content: 'Hora de colocar a mão na massa! Você conhecerá os sistemas específicos da sua área e acompanhará um colega mais experiente para entender o fluxo prático das atividades diárias.',
    linkLabel: 'Guia de Ferramentas de Trabalho'
  },
  {
    id: 'c5',
    title: 'Entendimento do Negócio',
    subtitle: 'DIA 4',
    description: 'Compreenda como sua área impacta o ecossistema da empresa.',
    iconType: 'chart',
    colorTheme: {
      bg: 'bg-emerald-50/60 dark:bg-emerald-950/20',
      border: 'border-emerald-100 dark:border-emerald-900/50',
      text: 'text-emerald-700 dark:text-emerald-300',
      badgeBg: 'bg-emerald-100 dark:bg-emerald-900',
      badgeText: 'text-emerald-800 dark:text-emerald-200'
    },
    whatToDo: [
      'Conhecer área e negócio',
      'Alinhamentos sobre atuação'
    ],
    whatIsExpected: 'Entender impacto no negócio',
    content: 'Nenhuma área trabalha sozinha. Hoje você vai entender como o seu papel se conecta com as outras áreas da Brasil TecPar e como nós geramos valor real para nossos clientes finais.',
    linkLabel: 'Apresentação do Modelo de Negócio'
  },
  {
    id: 'c6',
    title: 'Consolidação',
    subtitle: 'DIA 5',
    description: 'Fechamento da sua primeira semana com chave de ouro.',
    iconType: 'flag',
    colorTheme: {
      bg: 'bg-purple-50/60 dark:bg-purple-950/20',
      border: 'border-purple-100 dark:border-purple-900/50',
      text: 'text-purple-700 dark:text-purple-300',
      badgeBg: 'bg-purple-100 dark:bg-purple-900',
      badgeText: 'text-purple-800 dark:text-purple-200'
    },
    whatToDo: [
      'Fim da trilha Tec.ON',
      'Revisar aprendizados',
      'Tirar dúvidas',
      'Fechamento da semana'
    ],
    whatIsExpected: 'Segurança para atuar',
    content: 'Parabéns por concluir sua primeira semana! Hoje é dia de revisar tudo o que aprendeu, alinhar os próximos passos com seu gestor e celebrar o início dessa grande jornada conosco.',
    linkLabel: 'Enviar Feedback da Primeira Semana'
  }
];

export const LEADER_JOURNEY: JourneyStep[] = [
  {
    id: 'l1',
    title: 'Boas-vindas',
    subtitle: 'PASSO 1',
    description: 'Boas-vindas exclusivas para a liderança da Brasil TecPar.',
    iconType: 'video',
    colorTheme: {
      bg: 'bg-teal-50/60 dark:bg-teal-950/20',
      border: 'border-teal-100 dark:border-teal-900/50',
      text: 'text-teal-700 dark:text-teal-300',
      badgeBg: 'bg-teal-100 dark:bg-teal-900',
      badgeText: 'text-teal-800 dark:text-teal-200'
    },
    whatToDo: [
      'Acessar o portal de ambientação',
      'Assistir ao vídeo institucional',
      'Entender o contexto da empresa'
    ],
    whatIsExpected: 'Visão inicial do negócio',
    content: 'Como líder na Brasil TecPar, você tem um papel fundamental na condução da nossa estratégia e no desenvolvimento de pessoas. Comece sua jornada entendendo nosso propósito e o impacto da sua liderança.',
    linkLabel: 'Assistir Mensagem do CEO para Líderes'
  },
  {
    id: 'l2',
    title: 'Pré-Ambientação',
    subtitle: 'PASSO 2',
    description: 'Explore nossos dados públicos, relatórios e estrutura corporativa.',
    iconType: 'book',
    colorTheme: {
      bg: 'bg-blue-50/60 dark:bg-blue-950/20',
      border: 'border-blue-100 dark:border-blue-900/50',
      text: 'text-blue-700 dark:text-blue-300',
      badgeBg: 'bg-blue-100 dark:bg-blue-900',
      badgeText: 'text-blue-800 dark:text-blue-200'
    },
    whatToDo: [
      'Acessar o Portal de Ambientação',
      'Explorar conteúdos institucionais:',
      '• Relatorio Integrado',
      '• Site Empresa',
      '• Site de RI'
    ],
    whatIsExpected: 'Entendimento básico da empresa',
    content: 'Para liderar com propriedade, é essencial conhecer nossos números e governança. Disponibilizamos nosso Relatório Integrado e links para o portal de RI para que você compreenda nossa solidez de mercado.',
    linkLabel: 'Acessar Relatório Integrado',
    documentSummary: {
      title: 'Relatório Integrado Brasil TecPar',
      overview: 'Este relatório consolida os resultados operacionais, financeiros e as iniciativas de ESG da Brasil TecPar no último ano fiscal.',
      highlights: [
        { title: 'Crescimento Sustentável', description: 'Expansão da rede de fibra óptica e consolidação de novos clusters de mercado.' },
        { title: 'Governança Corporativa', description: 'Estrutura de tomada de decisão, comitês de ética e conformidade regulatória.' },
        { title: 'Responsabilidade Social', description: 'Projetos de inclusão digital e capacitação tecnológica nas comunidades atendidas.' }
      ],
      pagesCount: 45,
      readTime: '15 min'
    }
  },
  {
    id: 'l3',
    title: 'Agenda Estratégica',
    subtitle: 'PASSO 3',
    description: 'Planeje suas conexões e inicie sua trilha de liderança.',
    iconType: 'chat',
    colorTheme: {
      bg: 'bg-cyan-50/60 dark:bg-cyan-950/20',
      border: 'border-cyan-100 dark:border-cyan-900/50',
      text: 'text-cyan-700 dark:text-cyan-300',
      badgeBg: 'bg-cyan-100 dark:bg-cyan-900',
      badgeText: 'text-cyan-800 dark:text-cyan-200'
    },
    whatToDo: [
      'Acessar o Tec.ON | Trilha Ambientação | Líder',
      'Conversar com gestor, pares, stakeholders e equipe',
      'Registrar percepções'
    ],
    whatIsExpected: 'Clareza de expectativas e desafios, Primeira leitura do negócio',
    content: 'Suas primeiras conexões definirão o sucesso da sua gestão. Agende conversas individuais com seus liderados diretos, pares estratégicos e stakeholders para mapear os principais desafios.',
    linkLabel: 'Acessar Trilha de Líderes no Tec.ON'
  },
  {
    id: 'l4',
    title: 'Imersão Executiva',
    subtitle: 'PASSO 4',
    description: 'Participe ativamente das discussões estratégicas da companhia.',
    iconType: 'chess',
    colorTheme: {
      bg: 'bg-indigo-50/60 dark:bg-indigo-950/20',
      border: 'border-indigo-100 dark:border-indigo-900/50',
      text: 'text-indigo-700 dark:text-indigo-300',
      badgeBg: 'bg-indigo-100 dark:bg-indigo-900',
      badgeText: 'text-indigo-800 dark:text-indigo-200'
    },
    whatToDo: [
      'Participar das discussões',
      'Validar percepções'
    ],
    whatIsExpected: 'Alinhamento com estratégia e direcionadores',
    content: 'Nossa operação é complexa e dinâmica. Compreender a divisão por Clusters e Regionais ajudará você a tomar decisões mais ágeis e alinhadas com a governança corporativa.',
    linkLabel: 'Ver Mapa de Clusters e Regionais'
  },
  {
    id: 'l5',
    title: 'Leitura do Negócio',
    subtitle: 'PASSO 5',
    description: 'Mergulhe nos dados operacionais e identifique oportunidades.',
    iconType: 'chart',
    colorTheme: {
      bg: 'bg-emerald-50/60 dark:bg-emerald-950/20',
      border: 'border-emerald-100 dark:border-emerald-900/50',
      text: 'text-emerald-700 dark:text-emerald-300',
      badgeBg: 'bg-emerald-100 dark:bg-emerald-900',
      badgeText: 'text-emerald-800 dark:text-emerald-200'
    },
    whatToDo: [
      'Analisar dados',
      'Observar operação'
    ],
    whatIsExpected: 'Diagnóstico da área, Identificação de oportunidades',
    content: 'Com base nos dados coletados e na observação da rotina, elabore um diagnóstico inicial da sua área. Isso servirá de base para o seu plano de atuação dos próximos 90 dias.',
    linkLabel: 'Acessar Dashboard de Indicadores'
  },
  {
    id: 'l6',
    title: 'Checkpoints',
    subtitle: 'PASSO 6',
    description: 'Valide seu plano de ação e estabeleça sua autonomia.',
    iconType: 'check',
    colorTheme: {
      bg: 'bg-violet-50/60 dark:bg-violet-950/20',
      border: 'border-violet-100 dark:border-violet-900/50',
      text: 'text-violet-700 dark:text-violet-300',
      badgeBg: 'bg-violet-100 dark:bg-violet-900',
      badgeText: 'text-violet-800 dark:text-violet-200'
    },
    whatToDo: [
      'Apresentar evolução',
      'Alinhar com gestor'
    ],
    whatIsExpected: 'Clareza de próximos passos, Evolução e autonomia',
    content: 'Apresente seu plano de ação ao seu gestor para garantir alinhamento de expectativas. Estabeleça os rituais de comunicação (reuniões de equipe, 1:1s) para iniciar sua gestão com foco e clareza.',
    linkLabel: 'Modelo de Plano de Ação 90 Dias'
  }
];

export const LIBRARY_ITEMS: LibraryItem[] = [
  {
    id: 'lib1',
    title: 'Vídeo Institucional Brasil TecPar',
    description: 'Conheça nossa história, propósito e o que nos move todos os dias.',
    category: 'Cultura',
    type: 'video',
    url: '#',
    thumbnail: 'https://picsum.photos/seed/techpar1/400/250'
  },
  {
    id: 'lib2',
    title: 'Relatório Integrado Anual',
    description: 'Documento completo com nossos resultados financeiros, sociais e de governança.',
    category: 'Negócio',
    type: 'pdf',
    url: '#',
    thumbnail: 'https://picsum.photos/seed/techpar2/400/250'
  },
  {
    id: 'lib3',
    title: 'Guia de Benefícios Brasil TecPar',
    description: 'Tudo sobre seu plano de saúde, vale alimentação, seguro de vida e muito mais.',
    category: 'Benefícios',
    type: 'pdf',
    url: '#',
    thumbnail: 'https://picsum.photos/seed/techpar3/400/250'
  },
  {
    id: 'lib4',
    title: 'Estrutura Organizacional: Clusters e Regionais',
    description: 'Entenda como dividimos nossa operação para garantir agilidade e proximidade.',
    category: 'Estrutura',
    type: 'link',
    url: '#',
    thumbnail: 'https://picsum.photos/seed/techpar4/400/250'
  },
  {
    id: 'lib5',
    title: 'Código de Conduta e Ética',
    description: 'Nossas diretrizes para garantir um ambiente de trabalho íntegro e respeitoso.',
    category: 'Cultura',
    type: 'pdf',
    url: '#',
    thumbnail: 'https://picsum.photos/seed/techpar5/400/250'
  },
  {
    id: 'lib6',
    title: 'Manual de Segurança da Informação',
    description: 'Boas práticas para proteger nossos dados e os dados de nossos clientes.',
    category: 'Geral',
    type: 'pdf',
    url: '#',
    thumbnail: 'https://picsum.photos/seed/techpar6/400/250'
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'Que horas começa meu primeiro dia de trabalho?',
    answer: 'Geralmente, o onboarding com o time de Talentos começa às 09:00 (horário de Brasília). No entanto, confirme o horário exato no e-mail de boas-vindas enviado pelo RH ou consulte seu gestor direto.',
    category: 'Primeiro Dia'
  },
  {
    id: 'faq2',
    question: 'Vou receber equipamento de trabalho (notebook, celular)?',
    answer: 'Sim, se a sua função exigir equipamentos corporativos, eles serão entregues no seu primeiro dia (para trabalho presencial) ou enviados para sua residência (para trabalho remoto). As orientações de rastreio são enviadas por e-mail.',
    category: 'Equipamentos'
  },
  {
    id: 'faq3',
    question: 'Como faço para acessar a plataforma Tec.ON?',
    answer: 'Seus dados de acesso à plataforma de educação Tec.ON serão gerados e enviados para o seu e-mail corporativo no seu primeiro dia de trabalho, logo após a sua contratação ser oficializada no sistema.',
    category: 'Sistemas'
  },
  {
    id: 'faq4',
    question: 'Preciso ir presencialmente no primeiro dia?',
    answer: 'Isso depende do seu modelo de contratação (Presencial, Híbrido ou Remoto). Essa informação consta no seu contrato de trabalho e no e-mail de orientações enviado pelo time de Talentos.',
    category: 'Primeiro Dia'
  },
  {
    id: 'faq5',
    question: 'Como funciona o vale-refeição/alimentação?',
    answer: 'O benefício é creditado mensalmente no seu cartão de benefícios. Você receberá o cartão físico e as instruções de desbloqueio durante a sua primeira semana de trabalho.',
    category: 'Benefícios'
  }
];

export const FIRST_WEEK_SCHEDULE: ScheduleDay[] = [
  {
    day: 'Segunda-feira (Dia 1)',
    title: 'Boas-vindas e Conexão',
    events: [
      { time: '09:00 - 11:00', title: 'Integração com Talentos', description: 'Apresentação institucional, cultura e benefícios da Brasil TecPar.', icon: 'users' },
      { time: '11:00 - 12:00', title: 'Entrega de Equipamentos', description: 'Configuração inicial de acessos e recebimento de ferramentas de trabalho.', icon: 'laptop' },
      { time: '14:00 - 15:30', title: 'Alinhamento com Gestor', description: 'Boas-vindas do gestor direto e visão geral das metas da semana.', icon: 'briefcase' }
    ]
  },
  {
    day: 'Terça-feira (Dia 2)',
    title: 'Imersão na Cultura',
    events: [
      { time: '09:30 - 11:00', title: 'Trilha Tec.ON', description: 'Início dos módulos obrigatórios de cultura e segurança da informação.', icon: 'book-open' },
      { time: '14:00 - 15:00', title: 'Apresentação da Equipe', description: 'Reunião rápida para conhecer os colegas de trabalho e suas funções.', icon: 'smile' }
    ]
  },
  {
    day: 'Quarta-feira (Dia 3)',
    title: 'Ferramentas e Processos',
    events: [
      { time: '10:00 - 12:00', title: 'Treinamento de Sistemas', description: 'Apresentação prática das ferramentas diárias utilizadas pela sua área.', icon: 'settings' },
      { time: '15:00 - 16:30', title: 'Shadowing (Acompanhamento)', description: 'Acompanhe a rotina prática de um colega experiente da sua equipe.', icon: 'eye' }
    ]
  },
  {
    day: 'Quinta-feira (Dia 4)',
    title: 'Entendimento do Negócio',
    events: [
      { time: '11:00 - 12:00', title: 'Papo de Negócio', description: 'Entenda como nossa operação de Clusters e Regionais gera valor.', icon: 'trending-up' },
      { time: '14:00 - 15:30', title: 'Alinhamento de Atividades', description: 'Definição das suas primeiras tarefas práticas com apoio do gestor.', icon: 'check-square' }
    ]
  },
  {
    day: 'Sexta-feira (Dia 5)',
    title: 'Consolidação e Feedback',
    events: [
      { time: '10:00 - 11:30', title: 'Conclusão da Trilha Tec.ON', description: 'Finalização dos módulos iniciais de integração.', icon: 'award' },
      { time: '16:00 - 17:00', title: 'Feedback da Semana', description: 'Conversa rápida com seu gestor para avaliar sua primeira semana.', icon: 'message-square' }
    ]
  }
];

export const MOCK_AI_QUESTIONS: AIQuestion[] = [
  { id: 'q1', question: 'Que horas preciso chegar no primeiro dia?', timestamp: '2025-05-10 08:32', userRole: UserRole.COLLABORATOR, resolved: true, topic: 'Horários' },
  { id: 'q2', question: 'Vou receber notebook em casa?', timestamp: '2025-05-10 09:15', userRole: UserRole.COLLABORATOR, resolved: true, topic: 'Equipamentos' },
  { id: 'q3', question: 'Como funciona o reembolso de quilometragem?', timestamp: '2025-05-10 10:02', userRole: UserRole.LEADER, resolved: false, topic: 'Políticas' },
  { id: 'q4', question: 'Onde fica a unidade de Porto Alegre?', timestamp: '2025-05-10 11:45', userRole: UserRole.COLLABORATOR, resolved: true, topic: 'Localização' },
  { id: 'q5', question: 'Qual o valor do vale alimentação?', timestamp: '2025-05-10 13:20', userRole: UserRole.COLLABORATOR, resolved: true, topic: 'Benefícios' },
  { id: 'q6', question: 'Preciso enviar a carteira de trabalho física?', timestamp: '2025-05-10 14:10', userRole: UserRole.COLLABORATOR, resolved: false, topic: 'Documentação' }
];