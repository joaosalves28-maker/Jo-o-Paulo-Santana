import { ProfileData } from '../types';
import profileAvatarImg from '../assets/images/exact_speaker_photo_1787851446362.jpg';

export const defaultProfile: ProfileData = {
  id: 'joao-santana',
  slug: 'joaosantana',
  brand: {
    name: 'AJ Soluções Digitais',
    tagline: 'Tecnologia • IA • Automação • Design',
    logoInitials: 'AJ',
    logoSubtext: 'SOLUÇÕES DIGITAIS',
    slogan: 'Soluções inteligentes para um mundo digital.',
    copyrightText: '© 2026 AJ Soluções Digitais. Todos os direitos reservados.'
  },
  personal: {
    firstName: 'João',
    lastName: 'Santana',
    role: 'Especialista em Inteligência Artificial e Automação de Processos',
    tagline: 'Transformo tecnologia em soluções inteligentes que geram resultados reais para empresas.',
    bioShort: 'Apaixonado por tecnologia e inovação, ajudo empresas a automatizar processos, tomar decisões inteligentes e crescer com eficiência.',
    bioFull: 'Com vasta experiência em desenvolvimento de software de alta performance, arquitetura de sistemas com inteligência artificial generativa e automação de fluxos operacionais, atuo desenvolvendo ecossistemas digitais que reduzem custos operacionais em até 65% e aumentam a capacidade de escala dos negócios.',
    avatarUrl: profileAvatarImg,
    locationName: 'São Paulo, SP - Brasil (Atendimento Global)',
    locationUrl: 'https://maps.google.com/?q=São+Paulo+SP',
    yearsOfExperience: 'Mais de 5 anos de experiência'
  },
  contact: {
    whatsappNumber: '+5511999998888',
    whatsappMessage: 'Olá João! Vi seu cartão digital da AJ Soluções Digitais e gostaria de conversar sobre soluções para o meu negócio.',
    phone: '+55 (11) 99999-8888',
    email: 'contato@ajdigital.com.br',
    instagramHandle: '@ajsolucoesdigitais',
    instagramUrl: 'https://instagram.com/ajsolucoesdigitais',
    linkedinProfile: 'joao-santana-aj',
    linkedinUrl: 'https://linkedin.com/in/joao-santana',
    websiteUrl: 'https://ajdigital.com.br',
    websiteDisplay: 'ajdigital.com.br',
    address: 'Av. Paulista, 1000 - Bela Vista, São Paulo - SP',
    googleMapsUrl: 'https://maps.google.com/?q=Av.+Paulista,+São+Paulo'
  },
  metrics: [
    {
      id: 'stat-1',
      value: '+50',
      label: 'Projetos',
      sublabel: 'Entregues',
      iconName: 'Rocket'
    },
    {
      id: 'stat-2',
      value: '+30',
      label: 'Clientes',
      sublabel: 'Atendidos',
      iconName: 'Users'
    },
    {
      id: 'stat-3',
      value: '98%',
      label: 'Satisfação',
      sublabel: 'dos Clientes',
      iconName: 'Star'
    }
  ],
  aboutHighlights: [
    {
      id: 'high-1',
      title: 'Mais de 5 anos de experiência',
      description: 'em soluções digitais e engenharia de software',
      iconName: 'Briefcase'
    },
    {
      id: 'high-2',
      title: 'Especialista em IA, automação',
      description: 'e desenvolvimento web de alta performance',
      iconName: 'Cpu'
    },
    {
      id: 'high-3',
      title: 'Foco em resultados, performance',
      description: 'e escalabilidade comercial contínua',
      iconName: 'TrendingUp'
    }
  ],
  services: [
    {
      id: 'srv-ai',
      title: 'Inteligência Artificial',
      shortDesc: 'Soluções inteligentes que aprendem, analisam e geram resultados extraordinários.',
      fullDesc: 'Implementação de modelos generativos (LLMs), visão computacional e análise preditiva adaptada à realidade do seu modelo de negócio.',
      iconName: 'Brain',
      features: [
        'Modelos de IA Generativa personalizados',
        'Processamento inteligente de documentos e dados',
        'Integração de APIs de IA aos sistemas legados',
        'Análise preditiva de vendas e comportamento'
      ],
      deliverables: ['Diagnóstico de IA', 'Pipeline de dados', 'Deploy em nuvem', 'Treinamento da equipe']
    },
    {
      id: 'srv-auto',
      title: 'Automação de Processos',
      shortDesc: 'Automatizo tarefas, reduzo erros e aumento a eficiência do seu negócio.',
      fullDesc: 'Conexão inteligente entre sistemas (CRMs, ERPs, WhatsApp, Planilhas e Financeiro) eliminando gargalos operacionais.',
      iconName: 'Cog',
      features: [
        'Integrações com Webhooks e APIs via n8n / Make',
        'Automação de faturamento e emissão de notas',
        'Sincronização bidirecional de dados entre CRMs',
        'Notificações inteligentes no WhatsApp e Telegram'
      ],
      deliverables: ['Mapeamento de fluxos', 'Scripts de integração', 'Painel de logs', 'Garantia de 90 dias']
    },
    {
      id: 'srv-web',
      title: 'Sites e Landing Pages',
      shortDesc: 'Sites modernos, rápidos e otimizados para conversão e experiência do usuário.',
      fullDesc: 'Construção de páginas ultra-rápidas com design cinematográfico, SEO avançado e arquitetura focada em geração de leads e vendas.',
      iconName: 'Layout',
      features: [
        'Design 100% exclusivo e responsivo',
        'Carregamento instantâneo (Core Web Vitals A+)',
        'Integração com Google Analytics e Pixel Meta',
        'Formulários inteligentes com validação direta'
      ],
      deliverables: ['Protótipo UI/UX', 'Código em React/Next.js', 'Domínio e SSL configurados', 'Suporte técnico']
    },
    {
      id: 'srv-dashboards',
      title: 'Dashboards Inteligentes',
      shortDesc: 'Painéis de dados interativos para você tomar decisões com base em informações.',
      fullDesc: 'Consolidação de métricas vitais da sua empresa em visualizações em tempo real, limpas e acessíveis de qualquer dispositivo.',
      iconName: 'BarChart3',
      features: [
        'Visualização de KPIs financeiros e comerciais',
        'Filtros dinâmicos por período, filial e produto',
        'Exportação automatizada de relatórios em PDF/Excel',
        'Alertas de anomalias e metas automáticos'
      ],
      deliverables: ['Modelagem de dados', 'Dashboard em nuvem', 'Controle de acessos', 'Manual do usuário']
    },
    {
      id: 'srv-agents',
      title: 'Agentes de IA',
      shortDesc: 'Agentes inteligentes que atendem, qualificam e geram resultados 24h por dia.',
      fullDesc: 'Criação de assistentes virtuais cognitivos conectados ao WhatsApp, Instagram e Web para suporte e vendas 24/7 com linguagem natural humana.',
      iconName: 'Bot',
      features: [
        'Atendimento com memória contextual de conversas',
        'Agendamento automático no Google Agenda / Cal.com',
        'Qualificação de leads antes do transbordo humano',
        'Treinamento com a base de conhecimento da empresa'
      ],
      deliverables: ['Fluxo conversacional', 'Integração WhatsApp API', 'Painel de métricas', 'Ajuste de tom de voz']
    },
    {
      id: 'srv-consulting',
      title: 'Consultoria Estratégica',
      shortDesc: 'Estratégias personalizadas para acelerar o crescimento do seu negócio.',
      fullDesc: 'Diagnóstico detalhado da maturidade digital da sua empresa com plano de ação de curto, médio e longo prazo para ganhos imediatos.',
      iconName: 'Users',
      features: [
        'Mapeamento de gargalos e oportunidades digitais',
        'Definição da stack tecnológica ideal',
        'Estudo de viabilidade e ROI de automações',
        'Mentoria direta para líderes e gestores'
      ],
      deliverables: ['Relatório executivo', 'Roadmap de execução', 'Sessões 1-on-1', 'Acompanhamento quinzenal']
    }
  ],
  portfolio: [
    {
      id: 'port-1',
      title: 'Dashboard Financeiro Corporativo',
      category: 'Dashboards & BI',
      shortDesc: 'Dashboard completo para gestão financeira com dados e conciliação em tempo real.',
      fullDesc: 'Desenvolvimento de uma plataforma financeira centralizada para uma fintech regional, unificando 4 adquirentes de pagamento, contas bancárias e emissão de notas fiscais com previsibilidade de fluxo de caixa baseada em inteligência artificial.',
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      tags: ['React', 'TypeScript', 'Tailwind', 'Recharts', 'FastAPI'],
      metrics: [
        { label: 'Tempo de Fechamento', value: '-80%' },
        { label: 'Volume Transacionado', value: 'R$ 4.2M/mês' },
        { label: 'Acurácia de Dados', value: '99.9%' }
      ],
      clientName: 'Grupo Vértice Finance',
      deliverableHighlights: [
        'Automação da conciliação bancária via Open Finance',
        'Alertas preditivos de inadimplência',
        'Exportação de DRE gerencial em 1 clique'
      ],
      demoUrl: 'https://ajdigital.com.br/projetos/dashboard-financeiro'
    },
    {
      id: 'port-2',
      title: 'Agente de IA para Atendimento 24/7',
      category: 'Inteligência Artificial',
      shortDesc: 'Agente inteligente que atende, responde dúvidas e qualifica leads automaticamente.',
      fullDesc: 'Implementação de um agente de IA generativa no WhatsApp para uma rede de clínicas odontológicas, capaz de tirar dúvidas sobre tratamentos, consultar a agenda dos especialistas em tempo real e marcar consultas diretamente.',
      imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      tags: ['OpenAI / Gemini', 'n8n', 'WhatsApp Cloud API', 'Supabase'],
      metrics: [
        { label: 'Atendimentos Mensais', value: '+12.500' },
        { label: 'Taxa de Conversão', value: '+34%' },
        { label: 'Tempo Médio de Resposta', value: '< 3 seg' }
      ],
      clientName: 'Clínica OdontoPrime',
      deliverableHighlights: [
        'Transbordo inteligente para atendentes humanos',
        'Memória de histórico do paciente',
        'Lembretes automáticos 24h antes do horário'
      ],
      demoUrl: 'https://ajdigital.com.br/projetos/agente-ia-odontoprime'
    },
    {
      id: 'port-3',
      title: 'Landing Page de Alta Conversão SaaS',
      category: 'Web & UI/UX',
      shortDesc: 'Landing page moderna e otimizada para alta conversão de leads e retenção.',
      fullDesc: 'Design e engenharia de uma Landing Page com estética dark tech cinematográfica para uma startup de segurança em nuvem, integrando micro-animações, calculadora de ROI interativa e formulário conectado diretamente ao HubSpot.',
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      tags: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'HubSpot API'],
      metrics: [
        { label: 'Taxa de Conversão', value: '18.4%' },
        { label: 'Performance PageSpeed', value: '99/100' },
        { label: 'Novos MQLs/mês', value: '+450' }
      ],
      clientName: 'CyberGuard Security SaaS',
      deliverableHighlights: [
        'A/B testing integrado para headlines',
        'Carregamento abaixo de 0.8 segundos',
        'Modo interativo de demonstração de produto'
      ],
      demoUrl: 'https://ajdigital.com.br/projetos/cyberguard-saas'
    }
  ],
  video: {
    sectionTitle: 'CONHEÇA MEU TRABALHO',
    title: 'Soluções Digitais que Impulsionam Resultados',
    description: 'Assista a esta rápida apresentação de 90 segundos sobre como estruturo arquiteturas de IA e automações que transformam empresas.',
    thumbnailUrl: profileAvatarImg,
    duration: '01:30',
    bulletPoints: [
      'Como a IA reduz até 70% das tarefas manuais repetitivas',
      'Casos práticos de automações com ROI comprovado em 30 dias',
      'Metodologia de desenvolvimento ágil da AJ Soluções Digitais'
    ]
  },
  cta: {
    title: 'VAMOS CONVERSAR?',
    description: 'Estou pronto para ajudar você a transformar suas ideias em soluções digitais de alto impacto.',
    buttonText: 'FALAR NO WHATSAPP'
  }
};

// Alternate profile examples to demonstrate the replicable commercial engine
export const alternativeProfiles: Record<string, ProfileData> = {
  'joao-santana': defaultProfile,
  'ana-costa': {
    ...defaultProfile,
    id: 'ana-costa',
    slug: 'anacosta',
    personal: {
      ...defaultProfile.personal,
      firstName: 'Ana',
      lastName: 'Costa',
      role: 'Especialista em UI/UX & Desenvolvimento Front-end',
      tagline: 'Criando produtos digitais intuitivos, elegantes e centrados no usuário.',
      bioShort: 'Designer de produtos e desenvolvedora, transformo problemas complexos em interfaces simples e apaixonantes.',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80'
    },
    contact: {
      ...defaultProfile.contact,
      whatsappNumber: '+5511988887777',
      email: 'ana.costa@ajdigital.com.br',
      instagramHandle: '@anacosta.design'
    }
  },
  'lucas-moura': {
    ...defaultProfile,
    id: 'lucas-moura',
    slug: 'lucasmoura',
    personal: {
      ...defaultProfile.personal,
      firstName: 'Lucas',
      lastName: 'Moura',
      role: 'Consultor de Growth Marketing & Automação de Vendas',
      tagline: 'Construindo máquinas de aquisição e retenção acelerada para negócios B2B.',
      bioShort: 'Estrategista de marketing orientado a dados com foco em funis de vendas de alta performance.',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80'
    },
    contact: {
      ...defaultProfile.contact,
      whatsappNumber: '+5511977776666',
      email: 'lucas.moura@ajdigital.com.br',
      instagramHandle: '@lucasmoura.growth'
    }
  }
};
