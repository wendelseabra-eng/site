
import type { Service, Testimonial, Lawyer, Differentiator } from './types';
import { ScaleIcon, UserGroupIcon, ShieldCheckIcon, ChatBubbleLeftRightIcon, BriefcaseIcon, BuildingLibraryIcon, UsersIcon } from './components/IconComponents';

export const SERVICES: Service[] = [
  {
    id: 'direito-trabalhista',
    title: 'Direito Trabalhista',
    shortDescription: 'Defendemos seus direitos nas relações de trabalho, buscando a justiça e a devida compensação.',
    icon: BriefcaseIcon,
    hero: {
      title: 'Assessoria Especializada em Direito Trabalhista',
      subtitle: 'Garantimos que seus direitos como trabalhador sejam respeitados. Se você enfrentou demissão injusta, assédio ou não recebeu suas verbas rescisórias, estamos aqui para lutar por você.',
      image: 'https://picsum.photos/1200/800?random=1',
    },
    problems: [
        'Demissão sem justa causa e verbas não pagas.',
        'Acidentes de trabalho e doenças ocupacionais.',
        'Assédio moral e sexual no ambiente de trabalho.',
        'Horas extras não remuneradas e desvio de função.'
    ],
    solutions: [
        'Análise completa do seu caso para identificar todos os seus direitos.',
        'Negociação de acordos extrajudiciais para uma resolução rápida.',
        'Ajuizamento de Reclamação Trabalhista para buscar a máxima compensação.',
        'Acompanhamento processual transparente em todas as etapas.'
    ],
    faq: [
      { question: 'Quais são meus direitos em uma demissão sem justa causa?', answer: 'Você tem direito ao saldo de salário, aviso prévio, 13º salário proporcional, férias proporcionais + 1/3, e saque do FGTS com multa de 40%.' },
      { question: 'Quanto tempo tenho para entrar com uma ação trabalhista?', answer: 'O prazo é de até 2 anos após o término do contrato de trabalho.' },
    ],
  },
  {
    id: 'direito-previdenciario',
    title: 'Direito Previdenciário',
    shortDescription: 'Auxiliamos na conquista da sua aposentadoria e outros benefícios do INSS.',
    icon: BuildingLibraryIcon,
    hero: {
      title: 'Garanta sua Aposentadoria e Benefícios do INSS',
      subtitle: 'A burocracia do INSS pode ser um obstáculo. Nossa equipe de especialistas facilita o processo de solicitação de aposentadorias, pensões e auxílios, garantindo que você receba o benefício que merece.',
      image: 'https://picsum.photos/1200/800?random=2',
    },
    problems: [
        'Pedido de aposentadoria negado pelo INSS.',
        'Dificuldade em comprovar tempo de contribuição.',
        'Cálculo incorreto do valor do benefício.',
        'Necessidade de auxílio-doença ou BPC/LOAS.'
    ],
    solutions: [
        'Planejamento previdenciário completo para a melhor aposentadoria.',
        'Recursos administrativos e ações judiciais contra negativas do INSS.',
        'Revisão de aposentadorias para aumentar o valor do benefício.',
        'Assessoria completa na obtenção de auxílios e pensões.'
    ],
    faq: [
      { question: 'Meu pedido foi negado. O que fazer?', answer: 'Podemos analisar a negativa e entrar com um recurso administrativo ou uma ação judicial para reverter a decisão.' },
      { question: 'Como funciona a revisão da aposentadoria?', answer: 'Analisamos todo o seu histórico de contribuições para verificar se há erros no cálculo do INSS que possam aumentar o valor do seu benefício.' },
    ],
    subServices: [
      {
        id: 'salario-maternidade',
        title: 'Salário Maternidade',
        description: 'Um benefício essencial para mães seguradas do INSS durante o período de afastamento por parto, adoção ou guarda judicial. Garantimos que você receba o suporte financeiro a que tem direito neste momento tão importante.',
        details: [
          'Análise completa para verificar seu direito ao benefício.',
          'Auxílio no requerimento junto ao INSS para evitar erros e atrasos.',
          'Acompanhamento do processo do início ao fim.',
          'Ação judicial em caso de negativa indevida do INSS.',
          'Orientação sobre prazos e documentação necessária.'
        ]
      }
    ]
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'O escritório Chaveiro e Seabra foi fundamental para garantir meus direitos trabalhistas após uma demissão complicada. A equipe foi transparente e muito competente.',
    name: 'J. Silva',
    role: 'Ex-Analista de Sistemas',
    result: 'Resultado: Recebeu todas as verbas rescisórias devidas e uma indenização adicional.'
  },
  {
    quote: 'Consegui minha aposentadoria por tempo de contribuição graças à assessoria impecável deles. O INSS havia negado, mas eles reverteram a decisão na justiça.',
    name: 'M. Oliveira',
    role: 'Professora Aposentada',
    result: 'Resultado: Aposentadoria concedida com valor correto e recebimento dos atrasados.'
  },
];

export const LAWYERS: Lawyer[] = [
  {
    name: 'Dr. Lucas Chaveiro',
    title: 'Sócio Fundador - Especialista em Direito Trabalhista',
    bio: 'Com mais de 15 anos de experiência, Dr. Lucas Chaveiro é reconhecido por sua atuação estratégica e dedicada na defesa dos direitos dos trabalhadores. Sua missão é garantir que a justiça prevaleça em todas as relações de trabalho.',
    imageUrl: 'https://picsum.photos/400/400?random=4',
  },
  {
    name: 'Dra. Amanda Seabra',
    title: 'Sócia Fundadora - Especialista em Direito Previdenciário',
    bio: 'Dra. Amanda Seabra combina profundo conhecimento técnico com um atendimento humanizado, essencial para lidar com as delicadas questões do direito previdenciário. Ela se dedica a encontrar as melhores soluções para seus clientes.',
    imageUrl: 'https://picsum.photos/400/400?random=5',
  },
];

export const DIFFERENTIATORS: Differentiator[] = [
    {
        icon: UserGroupIcon,
        title: 'Atendimento Humanizado',
        description: 'Entendemos que por trás de cada caso existem pessoas. Oferecemos um atendimento próximo, empático e focado em suas necessidades.'
    },
    {
        icon: ShieldCheckIcon,
        title: 'Especialistas Dedicados',
        description: 'Nossa equipe é formada por advogados especialistas em suas áreas de atuação, garantindo conhecimento profundo e estratégico para o seu caso.'
    },
    {
        icon: ScaleIcon,
        title: 'Resultados Comprovados',
        description: 'Temos um histórico de sucesso em casos complexos, sempre buscando a solução mais eficaz e vantajosa para nossos clientes.'
    },
    {
        icon: ChatBubbleLeftRightIcon,
        title: 'Transparência Total',
        description: 'Você será informado sobre cada passo do seu processo, com comunicação clara e honesta, sem jargões jurídicos desnecessários.'
    }
];