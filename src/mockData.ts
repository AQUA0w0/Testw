/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Announcement, Story, MarketPrice, PriceTrend, AgroService } from './types';

export const CITIES_MT = [
  'Sorriso',
  'Sinop',
  'Lucas do Rio Verde',
  'Rondonópolis',
  'Cuiabá',
  'Nova Mutum',
  'Alta Floresta',
  'Primavera do Leste',
  'Campo Novo do Parecis',
  'Juína'
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Gado Nelore Pintado PO - Touros Prontos para Serviço',
    category: 'cattle',
    type: 'Nelore Pintado',
    price: 3200,
    unit: 'cabeça',
    quantity: 15,
    region: 'Sinop',
    sellerName: 'Vanderson da Silva - Fazenda Rio Negro',
    sellerPhone: '6699843211',
    isVerified: true,
    imageUrl: 'https://images.unsplash.com/photo-1543160889-4da3058a5da4?auto=format&fit=crop&w=800&q=80',
    date: 'Hoje, 09:30',
    description: 'Touros Nelore Pintados PO de extrema qualidade, criados a campo em Sinop-MT. Com andrológico completo positivo, ótimos aprumos e excelente genética para ganho de peso. Pronto para cobertura na estação.',
    distance: 42
  },
  {
    id: 'ann-2',
    title: 'Soja em Grãos Disponível - Padrão Trading (Safra 25/26)',
    category: 'grain',
    type: 'Soja',
    price: 135.50,
    unit: 'saco 60kg',
    quantity: 5000,
    region: 'Sorriso',
    sellerName: 'Agrícola Sorriso S/A',
    sellerPhone: '6698112334',
    isVerified: true,
    imageUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80',
    date: 'Ontem, 16:45',
    description: 'Lote de 5.000 sacos de soja convencional de ótima qualidade. Armazenado em silo certificado com umidade controlada em 13.5%. Retirada imediata ou frete a combinar via FOB.',
    distance: 12
  },
  {
    id: 'ann-3',
    title: 'Colheitadeira John Deere S680 com Plataforma 40 pés',
    category: 'machinery',
    type: 'Colheitadeira',
    price: 1850000,
    unit: 'R$',
    quantity: 1,
    region: 'Lucas do Rio Verde',
    sellerName: 'Carlos Eduardo Gatto',
    sellerPhone: '6599922114',
    isVerified: true,
    imageUrl: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80',
    date: 'Hoje, 07:15',
    description: 'Máquina ano 2020 de único dono com apenas 1.800 horas de motor. Toda revisada em concessionária autorizada, pneus seminovos, mapeamento completo JD Link ativo. Pronta para trabalhar no milho safrinha.',
    distance: 85
  },
  {
    id: 'ann-4',
    title: 'Bezerros de Cruzamento Industrial de Meio-Sangue Angus',
    category: 'cattle',
    type: 'Bezerros Angus x Nelore',
    price: 2150,
    unit: 'cabeça',
    quantity: 80,
    region: 'Rondonópolis',
    sellerName: 'Estância Bela Vista de MT',
    sellerPhone: '6699665544',
    isVerified: false,
    imageUrl: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=800&q=80',
    date: '2 dias atrás',
    description: 'Lote de 80 bezerros machos desmamados, média de 190kg. Ideais para confinamento e terminação rápida. Vacinação em dia, excelente carcaça e sanidade certificada.',
    distance: 135
  },
  {
    id: 'ann-5',
    title: 'Fertilizante NPK 04-14-08 Big Bag 1000kg',
    category: 'supplies',
    type: 'Fertilizante',
    price: 2400,
    unit: 'tonelada',
    quantity: 35,
    region: 'Cuiabá',
    sellerName: 'Revenda Agro-Oeste',
    sellerPhone: '6536214500',
    isVerified: true,
    imageUrl: 'https://images.unsplash.com/photo-1628352614027-e23e74109313?auto=format&fit=crop&w=800&q=80',
    date: '3 dias atrás',
    description: 'Adubo formulado NPK de alta solubilidade ideal para plantio. Estoque limitado à pronta entrega em Cuiabá mas entregamos em todo o Médio-Norte de Mato Grosso com frete subsidiado para cargas fechadas.',
    distance: 180
  },
  {
    id: 'ann-6',
    title: 'Trator Massey Ferguson 4707 Cabinado (75cv - 4x4)',
    category: 'machinery',
    type: 'Trator',
    price: 195000,
    unit: 'R$',
    quantity: 1,
    region: 'Nova Mutum',
    sellerName: 'Marcos de Souza Silva',
    sellerPhone: '6598445588',
    isVerified: false,
    imageUrl: 'https://images.unsplash.com/photo-1530268578403-10e3dcc842e1?auto=format&fit=crop&w=800&q=80',
    date: 'Ontem, 11:00',
    description: 'Trator MF seminovo com apenas 1.200h trabalhadas, ano 2021. Transmissão Synchro Shuttle, ar condicionado funcionando perfeitamente, ideal para tarefas de pecuária, pulverização média ou horta rústica.',
    distance: 55
  }
];

export const STORIES: Story[] = [
  {
    id: 'st-1',
    userName: 'Piloto Junior',
    farmName: 'Fazenda Progresso',
    title: 'Pulverização DJI T40 no Milho',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    imageUrl: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=400&q=80',
    category: 'drone'
  },
  {
    id: 'st-2',
    userName: 'Heitor Pivoto',
    farmName: 'Grupo AgroGatto',
    title: 'Pivô central bombando nas pastagens!',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    imageUrl: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=400&q=80',
    category: 'harvest'
  },
  {
    id: 'st-3',
    userName: 'Dra. Aline Agro',
    farmName: 'Consultoria AgroTech',
    title: 'Lavoura de soja nota 10 em Sinop',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    imageUrl: 'https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=400&q=80',
    category: 'farming'
  },
  {
    id: 'st-4',
    userName: 'Beto Pantanal',
    farmName: 'Fazenda Três Corações',
    title: 'Embarque de Nelore para cria',
    userAvatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&w=150&q=80',
    imageUrl: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=400&q=80',
    category: 'cattle'
  }
];

export const MARKET_PRICES: MarketPrice[] = [
  {
    city: 'Sorriso',
    soja: 135.00,
    milho: 48.50,
    boiGordo: 232.00,
    lastUpdate: '22/05/2026 11:00'
  },
  {
    city: 'Sinop',
    soja: 134.20,
    milho: 47.80,
    boiGordo: 230.50,
    lastUpdate: '22/05/2026 11:00'
  },
  {
    city: 'Rondonópolis',
    soja: 139.80,
    milho: 51.20,
    boiGordo: 238.00,
    lastUpdate: '22/05/2026 10:45'
  },
  {
    city: 'Lucas do Rio Verde',
    soja: 135.50,
    milho: 48.90,
    boiGordo: 233.00,
    lastUpdate: '22/05/2026 11:00'
  }
];

export const PRICE_TRENDS: PriceTrend[] = [
  { week: 'Semana 1', soja: 131.00, milho: 45.20, boiGordo: 228.00 },
  { week: 'Semana 2', soja: 132.50, milho: 46.10, boiGordo: 229.50 },
  { week: 'Semana 3', soja: 134.00, milho: 47.00, boiGordo: 231.00 },
  { week: 'Semana 4', soja: 133.50, milho: 46.90, boiGordo: 233.00 },
  { week: 'Semana 5', soja: 135.00, milho: 48.50, boiGordo: 235.00 }
];

export const INITIAL_SERVICES: AgroService[] = [
  {
    id: 'srv-1',
    category: 'drone',
    providerName: 'Sinop Drone Aero',
    providerAvatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=150&q=80',
    serviceTitle: 'Pulverização com Drone DJI Agras T40',
    description: 'Serviço profissional de pulverização de alta performance. Aplicação ultra uniformizada, economiza água e defensivos agroquímicos. Piloto certificado ANAC com frota de geradores e tanque d’água móvel próprio.',
    basePrice: 50,
    unit: '/ha',
    region: 'Sinop',
    phone: '6698877665',
    rating: 4.9,
    reviewsCount: 38,
    isVerified: true
  },
  {
    id: 'srv-2',
    category: 'machinery',
    providerName: 'Aluguel Sorriso Máquinas',
    providerAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80',
    serviceTitle: 'Aluguel de Grade Aradora e Trator 180cv',
    description: 'Trabalho completo de preparo do solo com trator cabinado John Deere e grade niveladora 32 discos. Aluguel inclui óleo, operador experiente e logística de deslocamento inclusa para Sorriso e Lucas-MT.',
    basePrice: 220,
    unit: '/hora',
    region: 'Sorriso',
    phone: '6699881144',
    rating: 4.7,
    reviewsCount: 19,
    isVerified: true
  },
  {
    id: 'srv-3',
    category: 'labor',
    providerName: 'AgroTrabalho - Diaristas Rurais Especializados',
    providerAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80',
    serviceTitle: 'Operadores de Colheitadeira e Tratoristas Temporários',
    description: 'Oferecemos mão de obra qualificada com experiência em marcas John Deere, Case, New Holland. Profissionais treinados com NR31 para colheita safrinha e plantio. Fechamentos por diária ou por contrato de safra.',
    basePrice: 350,
    unit: '/dia',
    region: 'Lucas do Rio Verde',
    phone: '6599223366',
    rating: 4.8,
    reviewsCount: 22,
    isVerified: true
  },
  {
    id: 'srv-4',
    category: 'transport',
    providerName: 'Boiadeiro MT Transportes',
    providerAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
    serviceTitle: 'Transporte de Gado - Carretas Truck de 2 Pisos',
    description: 'Transporte seguro e humanizado para criação bovina de corte e elite. Caminhões higienizados, motoristas rodados pelas piores estradas de MT com total zelo pelos animais. Rastreamento por satélite.',
    basePrice: 8.50,
    unit: '/km',
    region: 'Rondonópolis',
    phone: '6699900881',
    rating: 5.0,
    reviewsCount: 14,
    isVerified: false
  },
  {
    id: 'srv-5',
    category: 'agronomy',
    providerName: 'Dra. Aline Consultoria e CAR',
    providerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    serviceTitle: 'Laudo de Pragas e Cadastro Ambiental Rural (CAR)',
    description: 'Consultoria agronômica especializada em fertilidade de solos, recomendação de calagem e monitoramento integrado de pragas de grandes culturas. Regulamentação ambiental completa para a sua propriedade.',
    basePrice: 4000,
    unit: '/laudo',
    region: 'Nova Mutum',
    phone: '6598811223',
    rating: 4.9,
    reviewsCount: 11,
    isVerified: true
  }
];

export const INITIAL_ALERTS: AlertMessage[] = [
  {
    id: 'al-1',
    type: 'success',
    text: 'Preço da Soja subiu +2.3% em Rondonópolis atingindo R$ 139,80/sc!',
    city: 'Rondonópolis',
    timestamp: 'Há 5 min'
  },
  {
    id: 'al-2',
    type: 'warning',
    text: 'Drones de pulverização com alta demanda esta semana em Sorriso. Agende com antecedência!',
    city: 'Sorriso',
    timestamp: 'Há 1 hora'
  },
  {
    id: 'al-3',
    type: 'info',
    text: 'Previsão de estiagem nas próximas duas semanas favorece início da colheita do milho safrinha.',
    city: 'Lucas do Rio Verde',
    timestamp: 'Há 3 horas'
  }
];
